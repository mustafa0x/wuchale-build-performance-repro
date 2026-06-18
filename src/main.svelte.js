import {mount} from 'svelte'

import App from './App.svelte'

console.log(
    App,
)

mount(App, {
    target: document.body,
})
