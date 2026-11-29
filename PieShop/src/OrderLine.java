public class OrderLine {
    private final MenuItem item;
    private final int quantity;

    public OrderLine(MenuItem item, int quantity) {
        if (item == null || quantity < 1) {
            throw new IllegalArgumentException(
                "An order line needs a pie and quantity."
            );
        }

        this.item = item;
        this.quantity = quantity;
    }

    public double getSubtotal() {
        return item.getPrice() * quantity;
    }

    public String getCategory() {
        return item.getCategory();
    }
}
