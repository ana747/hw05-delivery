
 // delivery.js - Calculates delivery cost based on order amount, distance, and membership.
 // Rules: Delivery is free for members and orders of 50 GEL or more.
 // Otherwise, delivery costs 3 GEL plus 0.5 GEL per kilometer.

// data
const orderTotal = 42;
const distanceKm = 6;
const isMember = false;

// calculation
let deliveryFee = 3 + 0.5 * distanceKm;

// decision
let freeDelivery = false;

if (isMember || orderTotal >= 50) {
    deliveryFee = 0;
    freeDelivery = true;
} else {
    freeDelivery = false;
}

// result
if (freeDelivery) {
    console.log(`Your order costs ${orderTotal} GEL. Delivery is free.`);
} else {
    console.log(`Your order costs ${orderTotal} GEL. Delivery costs ${deliveryFee} GEL.`);
}
