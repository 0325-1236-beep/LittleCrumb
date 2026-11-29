public abstract class MenuItem {
    private final String name;
    private final double price;

    protected MenuItem(String name, double price) {
        if (name == null || name.isBlank() || price < 0) {
            throw new IllegalArgumentException(
                "A menu item needs a name and valid price."
            );
        }

        this.name = name;
        this.price = price;
    }

    public String getName() {
        return name;
    }

    public double getPrice() {
        return price;
    }

    public abstract String getCategory();
}
