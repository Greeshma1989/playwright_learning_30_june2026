function loginUser(email, password, callback) {

    console.log("Logging in...");

    // Simulating successful login
    const user = {
        id: 101,
        name: "Greeshma",
        email: email
    };

    callback(null, user);
}
function getUserProfile(userId, callback) { 
    console.log("2. Getting user profile...");
     setTimeout(() => { const profile = { userId: userId, name: "Pramod", age: 30, city: "Mumbai" };
      callback(null, profile); 
    }, 1000);
 }
function getUserOrders(userId, callback){
    console.log("3. Getting user orders...");
    setTimeout(() => {
        const orders = [ { id: 5001, productId: 1001, paymentId: 2001, shippingId: 3001 } ];
        callback(null,orders);        
    }, 1000);
}
function getOrderDetails(orderId, callback){
   console.log("4. Getting order details...");
    setTimeout(() => {
        const order = {
            id: orderId,
            productId: 1001,
            paymentId: 2001,
            shippingId: 3001,
            amount: 2500,
            status: "Confirmed"
        };
        callback(null, order);
    }, 1000);
}
function getPaymentDetails(paymentId, callback) {

    console.log("5. Getting payment details...");

    setTimeout(() => {

        const payment = {
            id: paymentId,
            method: "Credit Card",
            amount: 2500,
            status: "Paid"
        };

        callback(null, payment);

    }, 1000);
}
function getShippingDetails(shippingId, callback) {

    console.log("6. Getting shipping details...");

    setTimeout(() => {

        const shipping = {
            id: shippingId,
            address: "Mumbai, Maharashtra",
            courier: "BlueDart",
            status: "Shipped"
        };

        callback(null, shipping);

    }, 1000);
}
function getProductDetails(productId, callback) {

    console.log("7. Getting product details...");

    setTimeout(() => {

        const product = {
            id: productId,
            name: "Laptop",
            price: 2500,
            category: "Electronics"
        };

        callback(null, product);

    }, 1000);
}
function sendConfirmationEmail(
    email,
    order,
    payment,
    shipping,
    product,
    callback
) {

    console.log("8. Sending confirmation email...");

    setTimeout(() => {

        const emailResult = {
            to: email,
            message: "Order confirmation email sent successfully"
        };

        callback(null, emailResult);

    }, 1000);
}
function updateNotificationStatus(userId, callback) {

    console.log("9. Updating notification status...");

    setTimeout(() => {

        const result = {
            userId: userId,
            notificationSent: true
        };

        callback(null, result);

    }, 1000);
}
function generateReport(
    user,
    profile,
    order,
    payment,
    shipping,
    product,
    callback
) {

    console.log("10. Generating report...");

    setTimeout(() => {

        const report = {
            user: user.name,
            email: user.email,
            profile: profile,
            order: order,
            payment: payment,
            shipping: shipping,
            product: product,
            message: "Order process completed successfully"
        };

        callback(null, report);

    }, 1000);
}

loginUser("pramod@example.com", "password123", function (loginError, user) {

    if (loginError) {
        console.log("Login failed:", loginError);
        return;
    }

    console.log("User logged in:", user.id);

    getUserProfile(user.id, function (profileError, profile) {

        if (profileError) {
            console.log("Failed to get profile:", profileError);
            return;
        }

        console.log("Profile received");

        getUserOrders(user.id, function (ordersError, orders) {

            if (ordersError) {
                console.log("Failed to get orders:", ordersError);
                return;
            }

            console.log("Orders received");

            getOrderDetails(orders[0].id, function (orderError, order) {

                if (orderError) {
                    console.log("Failed to get order:", orderError);
                    return;
                }

                console.log("Order details received");

                getPaymentDetails(order.paymentId, function (paymentError, payment) {

                    if (paymentError) {
                        console.log("Failed to get payment:", paymentError);
                        return;
                    }

                    console.log("Payment details received");

                    getShippingDetails(order.shippingId, function (shippingError, shipping) {

                        if (shippingError) {
                            console.log("Failed to get shipping:", shippingError);
                            return;
                        }

                        console.log("Shipping details received");

                        getProductDetails(order.productId, function (productError, product) {

                            if (productError) {
                                console.log("Failed to get product:", productError);
                                return;
                            }

                            console.log("Product details received");

                            sendConfirmationEmail(
                                user.email,
                                order,
                                payment,
                                shipping,
                                product,
                                function (emailError, emailResult) {

                                    if (emailError) {
                                        console.log(
                                            "Failed to send email:",
                                            emailError
                                        );
                                        return;
                                    }

                                    console.log("Confirmation email sent");

                                    updateNotificationStatus(
                                        user.id,
                                        function (notificationError, result) {

                                            if (notificationError) {
                                                console.log(
                                                    "Failed to update notification:",
                                                    notificationError
                                                );
                                                return;
                                            }

                                            console.log(
                                                "Notification status updated"
                                            );

                                            generateReport(
                                                user,
                                                profile,
                                                order,
                                                payment,
                                                shipping,
                                                product,
                                                function (reportError, report) {

                                                    if (reportError) {
                                                        console.log(
                                                            "Failed to generate report:",
                                                            reportError
                                                        );
                                                        return;
                                                    }

                                                    console.log(
                                                        "Everything completed!"
                                                    );

                                                    console.log(report);
                                                }
                                            );
                                        }
                                    );
                                }
                            );
                        });
                    });
                });
            });
        });
    });
});

