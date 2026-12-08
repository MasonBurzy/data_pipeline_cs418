db = db.getSiblingDB("retail_analytics");

/*
Part 2: MongoDB (NoSQL)
*/


db.user_activity.insertMany([
    {
        user_id: "C001",
        name: "Alice Johnson",
        actions: [
            { type: "view", product_id: "P101", timestamp: "2026-01-09" },
            { type: "add_to_cart", product_id: "P101", timestamp: "2026-01-10" },
            { type: "purchase", product_id: "P101", timestamp: "2026-01-10" },
            { type: "view", product_id: "P104", timestamp: "2026-01-17" }
        ],
        device: "mobile"
    },
    {
        user_id: "C002",
        name: "Bob Smith",
        actions: [
            { type: "view", product_id: "P102", timestamp: "2026-01-11" },
            { type: "purchase", product_id: "P102", timestamp: "2026-01-12" },
            { type: "view", product_id: "P103", timestamp: "2026-01-26" },
            { type: "add_to_cart", product_id: "P103", timestamp: "2026-01-27" }
        ],
        device: "laptop"
    },
    {
        user_id: "C003",
        name: "Carol Lee",
        actions: [
            { type: "view", product_id: "P103", timestamp: "2026-01-14" },
            { type: "purchase", product_id: "P103", timestamp: "2026-01-15" },
            { type: "view", product_id: "P106", timestamp: "2026-01-31" },
            { type: "purchase", product_id: "P106", timestamp: "2026-02-01" }
        ],
        device: "tablet"
    },
    {
        user_id: "C004",
        name: "David Brown",
        actions: [
            { type: "view", product_id: "P101", timestamp: "2026-01-19" },
            { type: "add_to_cart", product_id: "P101", timestamp: "2026-01-20" }
        ],
        device: "mobile"
    },
    {
        user_id: "C005",
        name: "Emma Davis",
        actions: [
            { type: "view", product_id: "P105", timestamp: "2026-01-21" },
            { type: "purchase", product_id: "P105", timestamp: "2026-01-22" }
        ],
        device: "laptop"
    },
    {
        user_id: "C006",
        name: "Frank Miller",
        actions: [
            { type: "view", product_id: "P106", timestamp: "2026-01-24" },
            { type: "purchase", product_id: "P106", timestamp: "2026-01-25" }
        ],
        device: "desktop"
    },
    {
        user_id: "C007",
        name: "Grace Wilson",
        actions: [
            { type: "view", product_id: "P102", timestamp: "2026-01-28" },
            { type: "purchase", product_id: "P102", timestamp: "2026-01-29" }
        ],
        device: "mobile"
    },

    /* Insert at least 3 more documents into user_activity( 7 documents are given to you as a sample) */ 

    {
        user_id: "C008",
        name: "Hannah Green",
        actions: [
            { type: "view", product_id: "P104", timestamp: "2026-02-02" },
            { type: "add_to_cart", product_id: "P104", timestamp: "2026-02-03" }
        ],
        device: "mobile"
    },
    {
        user_id: "C009",
        name: "Ian Clark",
        actions: [
            { type: "view", product_id: "P102", timestamp: "2026-02-04" },
            { type: "add_to_cart", product_id: "P102", timestamp: "2026-02-04" },
            { type: "purchase", product_id: "P102", timestamp: "2026-02-05" }
        ],
        device: "laptop"
    },
    {
        user_id: "C010",
        name: "Julia Adams",
        actions: [
            { type: "view", product_id: "P101", timestamp: "2026-02-06" },
            { type: "view", product_id: "P103", timestamp: "2026-02-07" },
            { type: "view", product_id: "P101", timestamp: "2026-02-08" }
        ],
        device: "tablet"
    }
]);


/*
Write queries to:
Find users who added items to cart but did not purchase
*/
db.user_activity.find({
    actions: {
        $elemMatch: { type: "add_to_cart" }
    },
    "actions.type": { $ne: "purchase" }
});

// Count number of actions per user
db.user_activity.aggregate([
    {
        $project: {
            user_id: 1,
            name: 1,
            action_count: { $size: "$actions" }
        }
    }
]);


// Aggregate most viewed products
db.user_activity.aggregate([
    { $unwind: "$actions" },
    { $match: { "actions.type": "view" } },
    {
        $group: {
            _id: "$actions.product_id",
            total_views: { $sum: 1 }
        }
    },
    { $sort: { total_views: -1 } }
]); 
db.user_activity.countDocuments();
