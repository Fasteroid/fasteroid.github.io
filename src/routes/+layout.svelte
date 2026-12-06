<script lang="ts">
    import Navbar from "../components/navbar-rewrite/Navbar.svelte";
    import { page } from "$app/state";
    import type { FullPageData } from "#common/pagedata";
</script>

<svelte:head>
    <style lang="scss">
        @forward "src/globalstyle/global.scss";
    </style>
    <title>
        {page.data.titlePath.join(" | ")}
    </title>
</svelte:head>

<body>
    <Navbar/>

    <slot/>
</body>
