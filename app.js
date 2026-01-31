const app = Vue.createApp({
    data() {
        return {
            showBooks: true,
            books: [
                { title: 'name of the wind', author: 'patrick rothfuss'},
                { title: 'Never Let Me Go', author: 'Marty McFly'},
                { title: 'Sammy Best Day', author: 'Sammy'}
            ]
        }
    },
    methods: {
        toggleBooks() {
            this.showBooks = !this.showBooks
        }
    }
})

app.mount('#app')