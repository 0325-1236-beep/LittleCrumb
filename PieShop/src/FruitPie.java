public class FruitPie extends MenuItem {
    public FruitPie(String name, double price) {
        super(name, price);
    }

    @Override
    public String getCategory() {
        return "Fruit";
    }
}
