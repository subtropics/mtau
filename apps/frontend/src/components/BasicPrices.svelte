<script>
    import { fetchLatest } from "../scripts/api";
</script>

{#await fetchLatest() then latest}
    {#each Object.entries(latest.byDrink) as [drink, data]}
        <h1>{drink}</h1>
        {#each Object.entries(data) as [aggregator, prices]}
            <h3>{aggregator}</h3>
            <ul>
                {#each prices as price}
                    <li>
                        Volume: {price.volume} L / Price: ${price.price} / Price per
                        litre: ${price.price / price.volume}
                    </li>
                {/each}
            </ul>
        {/each}
    {/each}
{/await}
