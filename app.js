const app = Vue.createApp({
    data() {
        return {
            showBooks: true,
            books: [
                { img: './assets/1.jpg', title: 'name of the wind', author: 'patrick rothfuss', isFav: false},
                { img: './assets/2.jpg', title: 'Never Let Me Go', author: 'Marty McFly', isFav: false},
                { img: './assets/3.jpg', title: 'Sammy Best Day', author: 'Sammy', isFav: false}
            ]
        }
    },
    methods: {
        toggleShowBooks() {
            this.showBooks = !this.showBooks
        },
        toggleFav(book) {
            book.isFav = !book.isFav
        }
    }
})

app.mount('#app')