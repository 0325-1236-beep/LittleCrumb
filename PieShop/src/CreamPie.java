public class CreamPie extends MenuItem {
    public CreamPie(String name, double price) {
        super(name, price);
    }

    @Override
    public String getCategory() {
        return "Cream";
    }
}
