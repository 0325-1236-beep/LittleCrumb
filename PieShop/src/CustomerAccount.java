public class CustomerAccount {
    private final String name;
    private final String email;
    private String address;

    public CustomerAccount(String name, String email, String address) {
        if (name == null || name.isBlank() || email == null || !email.contains("@")) {
            throw new IllegalArgumentException(
                "Please provide a customer name and valid email."
            );
        }

        this.name = name;
        this.email = email;
        updateAddress(address);
    }

    public String getName() {
        return name;
    }

    public String getEmail() {
        return email;
    }

    public String getAddress() {
        return address;
    }

    public void updateAddress(String address) {
        if (address == null || address.isBlank()) {
            throw new IllegalArgumentException(
                "Please provide a delivery address."
            );
        }

        this.address = address.trim();
    }
}
