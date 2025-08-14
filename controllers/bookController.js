const prisma = require('../lib/prisma')

// POST http://localhost:3000/books
exports.createBook = async (req, res) => {
    const { title, author, categoryId, published_year } = req.body
    try {
        const book = await prisma.book.create({
            data: {
                title,
                author,
                categoryId,
                publishedYear: published_year
            }
        })
        res.status(201).json(book)
    } catch (error) {
        console.error("Error creating book:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

exports.updateBook = async (req, res) => {
    const { id } = req.params
    const { title, author, categoryId, published_year } = req.body

    try {
        const book = await prisma.book.update({
            where: { id: Number(id) },
            data: {
                title,
                author,
                categoryId,
                publishedYear: published_year
            }
        })
        res.json(book)
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Book not found" })
        }
        console.error("Error updating book:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

exports.deleteBook = async (req, res) => {
    const { id } = req.params

    try {
        await prisma.book.delete({
            where: { id: Number(id) }
        })
        res.status(204).send()
    } catch (error) {
        if (error.code === 'P2025') {
            return res.status(404).json({ error: "Book not found" })
        }
        console.error("Error deleting book:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

exports.getBooks = async (req, res) => {
    try {
        const books = await prisma.book.findMany({
            include: {
                category: true // Include category details
            }
        })
        res.json(books)
    } catch (error) {
        console.error("Error fetching books:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}

exports.getBookById = async (req, res) => {
    const { id } = req.params

    try {
        const book = await prisma.book.findUnique({
            where: { id: Number(id) },
            include: {
                category: true // Include category details
            }
        })

        if (!book) {
            return res.status(404).json({ error: "Book not found" })
        }

        res.json(book)
    } catch (error) {
        console.error("Error fetching book:", error)
        res.status(500).json({ error: "Internal server error" })
    }
}
