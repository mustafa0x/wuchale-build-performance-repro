{#if nav_list_type === 'a'}
<p>A</p>
{:else if nav_list_type === 'b'}
<p>B</p>
{:else if nav_list_type === 'c'}
<p>C</p>
{:else if nav_list_type === 'for_you'}
<div
    class="x"
>
    {#if for_you_state === 'loading'}
        <div
            class="x"
        >
            Loading…
        </div>
    {:else if for_you_state === 'connect'}
        <div
            class="x"
        >
            <p class="x">
                Connect Quran.com
            </p>
            <p class="x">
                Sign in with Quran.com to see your recent places and
                bookmarks here.
            </p>
        </div>
    {:else if for_you_state === 'needs_reconnect'}
        <div
            class="x"
        >
            <p class="x">
                Reconnect Quran.com
            </p>
            <p class="x">
                Sign in again to refresh your Quran.com connection.
            </p>
        </div>
    {:else if for_you_state === 'error'}
        <div
            class="x"
        >
            <p class="x">
                Could not load Quran.com items
            </p>
            <p class="x">
                You can still use Surahs, Juz, and Search.
            </p>
        </div>
    {:else if for_you_state === 'empty'}
        <div
            class="x"
        >
            <p class="x">
                Nothing here yet
            </p>
            <p class="x">
                Your Quran.com reading places and bookmarks will appear
                here.
            </p>
        </div>
    {:else if for_you_state === 'loaded' && for_you_data}
        {#if for_you_data.continue}
            <div class="x">
                <p
                    class="x"
                >
                    Continue reading
                </p>
                <button
                    class="x"
                    onclick={() => go_to_page(for_you_data.continue.page)}
                >
                    <div
                        class="x"
                    >
                        <span
                            class="x"
                        >
                            {for_you_data.continue.label ||
                                `Page ${for_you_data.continue.page}`}
                        </span>
                        <span
                            class="x"
                        >
                            Pg {for_you_data.continue.page}
                        </span>
                    </div>
                </button>
            </div>
        {/if}
        {#if for_you_data.recent.length}
            <div class="x">
                <p
                    class="x"
                >
                    Recent
                </p>
                {#each for_you_data.recent as item (item.id)}
                    <button
                        class="x"
                        onclick={() => go_to_page(item.page)}
                    >
                        <div
                            class="x"
                        >
                            <span
                                class="x"
                            >
                                {item.label || `Page ${item.page}`}
                            </span>
                            <span
                                class="x"
                            >
                                Pg {item.page}
                            </span>
                        </div>
                    </button>
                {/each}
            </div>
        {/if}
        {#if for_you_data.bookmarks.length}
            <div class="x">
                <p
                    class="x"
                >
                    Bookmarks
                </p>
                {#each for_you_data.bookmarks as item (item.id)}
                    <button
                        class="x"
                        onclick={() => go_to_page(item.page)}
                    >
                        <div
                            class="x"
                        >
                            <span
                                class="x"
                            >
                                {item.label || `Page ${item.page}`}
                            </span>
                            <span
                                class="x"
                            >
                                Pg {item.page}
                            </span>
                        </div>
                    </button>
                {/each}
            </div>
        {/if}
    {/if}
</div>
{/if}

<script>
let nav_list_type = $state('for_you')
let for_you_state = $state('loaded')
let for_you_data = $state({
continue: {id: 'continue', label: '', page: 1},
recent: [{id: 'recent', label: '', page: 2}],
bookmarks: [{id: 'bookmark', label: '', page: 3}],
})

function go_to_page() {}
</script>
