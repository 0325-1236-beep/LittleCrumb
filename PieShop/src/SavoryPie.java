public class SavoryPie extends MenuItem {
    public SavoryPie(String name, double price) {
        super(name, price);
    }

    @Override
    public String getCategory() {
        return "Savory";
    }
}
