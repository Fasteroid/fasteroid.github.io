<!-- 
    ProjectDirectory is a generalization of the BackgroundTitle + ProjectShelf combo most pages use.
-->

<script lang="ts">

    import { page } from "$app/state";
    import { base } from "#common/migration"; 
    import BackgroundTitle from "../titlebar/BackgroundTitle.svelte";
    import ProjectShelf from "../project-shelf/ProjectShelf.svelte";

    /** The directory to look for projects in */
    export let directory: string;
</script>

<style lang="scss">
    @forward "./project-directory.scss";
</style>

<div class="margins">
    <section>
        <BackgroundTitle background='{base}/assets/{directory}/banner.jpg'>
            {(page.data.longTitle ?? page.data.title) + " Adventures"}
        </BackgroundTitle>
        <ProjectShelf directory={directory}>
            <slot/>
        </ProjectShelf>
    </section>
</div>
