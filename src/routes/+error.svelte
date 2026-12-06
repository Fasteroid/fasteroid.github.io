<script lang="ts">
    import { base } from "#common/migration"; 
    import { page } from '$app/state';
</script>

<svelte:head>
    <title>OH NAR</title> 
</svelte:head>

<style lang="scss">
    @forward "./404.scss";
</style>


<div class="margins">
    <section>
        <hgroup>
            <h1>{$page.status}</h1>
        </hgroup>
        <div class="error-centerer">
            <img src="{base}/assets/404.gif" alt="bikini atoll explosion">
        </div>
    </section>
</div>
