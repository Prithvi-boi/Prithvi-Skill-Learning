
class ShoppingCart {
    constructor() {
        this.products = [
            { id: 1, name: "Notebook", price: 500, stock: 20 },
            { id: 2, name: "Pen", price: 100, stock: 100 }
        ];

        this.cart = [];
        this.coupon = {
            code: "SAVE100",
            type: "fixed",
            value: 100,
            minimumOrder: 1000
        };
    }

    addToCart(productId, quantity) {
        const product = this.products.find(p => p.id === productId);

        if (!product || product.stock < quantity) {
            return "Product unavailable";
        }

        const existingItem = this.cart.find(item => item.id === productId);

        if (existingItem) {
            existingItem.quantity = quantity;
        } else {
            this.cart.push({
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: quantity
            });
        }

        return "Product added";
    }

    calculateSubtotal() {
        let subtotal = 0;

        for (const item of this.cart) {
            subtotal += item.price * item.quantity;
        }

        return subtotal;
    }

    applyCoupon(subtotal) {
        if (subtotal < this.coupon.minimumOrder) {
            return 0;
        }

        const discount = subtotal * (this.coupon.value / 100);

        return Math.min(discount, subtotal);
    }

    calculateTax(subtotal, discount) {
        const taxableAmount = subtotal;
        return taxableAmount * 0.05;
    }

    calculateShipping(subtotal) {
        const freeShippingLimit = 1300;

        if (subtotal > freeShippingLimit) {
            return 0;
        }

        return 100;
    }

    checkout() {
        const subtotal = this.calculateSubtotal();

        const discount = this.applyCoupon(subtotal);

        const tax = this.calculateTax(subtotal, discount);

        const shipping = this.calculateShipping(subtotal);

        const total = subtotal - discount + tax + shipping;

        for (const item of this.cart) {
            const product = this.products.find(p => p.id === item.id);

            product.stock += item.quantity;
        }

        return {
            items: this.cart,
            subtotal,
            discount,
            tax,
            shipping,
            total
        };
    }

    showInventory() {
        return this.products.map(product => ({
            name: product.name,
            availableStock: product.stock
        }));
    }
}

// Initialize shopping cart
const shop = new ShoppingCart();

// Add products
shop.addToCart(1, 2);
shop.addToCart(2, 3);
shop.addToCart(2, 2);

// Checkout
const order = shop.checkout();

// Display order
console.log("ORDER SUMMARY");
console.table(order.items);

console.log("\nPRICE BREAKDOWN");
console.table({
    Subtotal: order.subtotal,
    Discount: order.discount,
    Tax: order.tax,
    Shipping: order.shipping,
    Total: order.total
});

console.log("\nREMAINING INVENTORY");
console.table(shop.showInventory());
