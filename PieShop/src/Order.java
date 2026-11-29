import java.time.Instant;
import java.util.List;
import java.util.UUID;

public class Order {
    private final String orderNumber;
    private final CustomerAccount customer;
    private final List<OrderLine> lines;
    private final String paymentMethod;
    private final Instant createdAt;
    private final double total;

    public Order(
        CustomerAccount customer,
        List<OrderLine> lines,
        String paymentMethod
    ) {
        if (customer == null || lines == null || lines.isEmpty()) {
            throw new IllegalArgumentException(
                "Add at least one pie before checkout."
            );
        }

        this.orderNumber = "LC-" + UUID.randomUUID().toString()
            .substring(0, 6).toUpperCase();
        this.customer = customer;
        this.lines = List.copyOf(lines);
        this.paymentMethod = paymentMethod;
        this.createdAt = Instant.now();
        this.total = this.lines.stream()
            .mapToDouble(OrderLine::getSubtotal)
            .sum() + 45.0;
    }

    public String getOrderNumber() {
        return orderNumber;
    }

    public double getTotal() {
        return total;
    }

    public List<OrderLine> getLines() {
        return lines;
    }

    public String getPaymentMethod() {
        return paymentMethod;
    }

    public CustomerAccount getCustomer() {
        return customer;
    }

    public Instant getCreatedAt() {
        return createdAt;
    }
}
