import com.sun.net.httpserver.HttpExchange;
import com.sun.net.httpserver.HttpHandler;
import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.regex.Matcher;
import java.util.regex.Pattern;
import java.util.stream.Collectors;

public class OrderApiHandler implements HttpHandler {
    private static final Pattern ORDER_ITEM_PATTERN = Pattern.compile(
        "\\{[^{}]*\\x22name\\x22\\s*:\\s*\\x22([^\\x22]+)\\x22"
            + "[^{}]*\\x22category\\x22\\s*:\\s*\\x22([^\\x22]+)\\x22"
            + "[^{}]*\\x22quantity\\x22\\s*:\\s*(\\d+)"
            + "[^{}]*\\x22unitPrice\\x22\\s*:\\s*([\\d.]+)[^{}]*}"
    );

    private static final Pattern JSON_STRING_PATTERN = Pattern.compile(
        "\\\"([^\\\"]+)\\\"\\s*:\\s*\\\"((?:\\\\.|[^\\\"])*)\\\""
    );

    private final OrderService orderService;

    public OrderApiHandler(OrderService orderService) {
        this.orderService = orderService;
    }

    @Override
    public void handle(HttpExchange exchange) throws IOException {
        addCorsHeaders(exchange);

        if ("OPTIONS".equalsIgnoreCase(exchange.getRequestMethod())) {
            exchange.sendResponseHeaders(204, -1);
            return;
        }

        if (!"POST".equalsIgnoreCase(exchange.getRequestMethod())) {
            sendJson(exchange, 405, "{\"error\":\"Use POST to place an order.\"}");
            return;
        }

        String requestBody = new String(
            exchange.getRequestBody().readAllBytes(),
            StandardCharsets.UTF_8
        );

        try {
            Order order = createOrder(requestBody);
            String categories = order.getLines().stream()
                .map(OrderLine::getCategory)
                .distinct()
                .collect(Collectors.joining(", "));
            String response = String.format(
                Locale.US,
                "{\"orderNumber\":\"%s\",\"total\":%.2f,\"paymentMethod\":\"%s\",\"categories\":\"%s\"}",
                order.getOrderNumber(),
                order.getTotal(),
                escapeJson(order.getPaymentMethod()),
                escapeJson(categories)
            );
            sendJson(exchange, 201, response);
        } catch (IllegalArgumentException exception) {
            String response = "{\"error\":\"" + escapeJson(exception.getMessage()) + "\"}";
            sendJson(exchange, 400, response);
        }
    }

    private Order createOrder(String requestBody) {
        String customerName = readStringField(requestBody, "customerName");
        String email = readStringField(requestBody, "email");
        String address = readStringField(requestBody, "address");
        String paymentMethod = readStringField(requestBody, "paymentMethod");
        List<OrderLine> orderLines = readOrderLines(requestBody);

        CustomerAccount customer = new CustomerAccount(customerName, email, address);
        return orderService.placeOrder(customer, orderLines, paymentMethod);
    }

    private List<OrderLine> readOrderLines(String requestBody) {
        List<OrderLine> orderLines = new ArrayList<>();
        Matcher itemMatcher = ORDER_ITEM_PATTERN.matcher(requestBody);

        while (itemMatcher.find()) {
            String itemName = itemMatcher.group(1);
            String category = itemMatcher.group(2).toLowerCase();
            int quantity = Integer.parseInt(itemMatcher.group(3));
            double unitPrice = Double.parseDouble(itemMatcher.group(4));

            MenuItem item = switch (category) {
                case "fruit" -> new FruitPie(itemName, unitPrice);
                case "cream" -> new CreamPie(itemName, unitPrice);
                case "savory" -> new SavoryPie(itemName, unitPrice);
                default -> throw new IllegalArgumentException(
                    "Unknown pie category: " + category
                );
            };

            orderLines.add(new OrderLine(item, quantity));
        }

        return orderLines;
    }

    private String readStringField(String json, String fieldName) {
        Matcher matcher = JSON_STRING_PATTERN.matcher(json);

        while (matcher.find()) {
            if (fieldName.equals(matcher.group(1))) {
                return matcher.group(2).replace("\\\"", "\"").trim();
            }
        }

        throw new IllegalArgumentException("Missing " + fieldName + ".");
    }

    private void addCorsHeaders(HttpExchange exchange) {
        exchange.getResponseHeaders().set("Access-Control-Allow-Origin", "*");
        exchange.getResponseHeaders().set("Access-Control-Allow-Headers", "Content-Type");
        exchange.getResponseHeaders().set("Access-Control-Allow-Methods", "POST, OPTIONS");
    }

    private void sendJson(HttpExchange exchange, int statusCode, String response)
        throws IOException {
        byte[] bytes = response.getBytes(StandardCharsets.UTF_8);
        exchange.getResponseHeaders().set(
            "Content-Type",
            "application/json; charset=utf-8"
        );
        exchange.sendResponseHeaders(statusCode, bytes.length);
        exchange.getResponseBody().write(bytes);
        exchange.close();
    }

    private String escapeJson(String value) {
        return value.replace("\\", "\\\\").replace("\"", "\\\"");
    }
}
