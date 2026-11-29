import java.util.ArrayList;
import java.util.List;

public class OrderService {
    private final List<Order> orders = new ArrayList<>();

    public synchronized Order placeOrder(
        CustomerAccount customer,
        List<OrderLine> lines,
        String paymentMethod
    ) {
        Order order = new Order(customer, lines, paymentMethod);
        orders.add(order);
        return order;
    }

    public synchronized List<Order> getOrders() {
        return List.copyOf(orders);
    }
}
