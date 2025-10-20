const CustomerController = {
    index: (req, res) => {
        res.json({
            crud: "read",
            name: "Erős István IIE, 2025-10-20",
            status: "success",
            endpoint: "/api/products"

        })
    },
    store: (req, res) => {
        res.json({
            crud: "create",
            name: "Erős István IIE, 2025-10-20",
            status: "success",
            endpoint: "/api/products"
})
    },
    update: (req, res) => {
        res.json({
            crud: "update",
            name: "Erős István IIE, 2025-10-20",
            status: "success",
            endpoint: "/api/products"

        })
    },
    destroy: (req, res) => {
        res.json({
            crud: "delete",
            name: "Erős István IIE, 2025-10-20",
            status: "success",
            endpoint: "/api/products"

        })
    }

}

export default CustomerController