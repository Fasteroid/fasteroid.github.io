<script lang="ts">
    import { page } from '$app/state';
    import { base } from "#common/migration"; 
    import pagelinks from '#common/json/pagelinks.json'
    import routes from '#common/json/pagetree.json'
    import { TreeNode } from '#common/treelib';
        
    let currentPage = `${base}${page.url.pathname}`;

    TreeNode.setWebBase(base);
    const pagetree = TreeNode.fromJSON(routes);

    console.log(base)

    // this second arg might look stupid, but it's required for reactivity
    function isActive(page: string, currentPage: string): boolean {
        return currentPage.startsWith(page)
    }

</script>

<style lang="scss">
    @forward "./navbar.scss";
</style>

<nav>
    <div class="home">
        <span>
            <a href="https://github.com/Fasteroid/fasteroid.github.io">
                <span class="glowy">FAST'S CODE CREATIONS</span>
            </a>
            <a class="minecraftsplash" href="https://svelte.dev">Now with Svelte!</a>
        </span>
    </div>
    <div class="right">
        <div class="dropdown">
            <div class="top">
                <span>Links</span>
            </div>
            <div class="tray real-entries">
                {#each pagelinks as link}
                    <a href="{link.url}" class="icons">
                        <img src="{base}/{link.icon}" alt="{link.title}">
                        <span>{link.title}</span>
                    </a>
                {/each}
            </div>
            <div class="tray width-enforcers icons">
                {#each pagelinks as dummy}
                    <a href="{dummy.url}" class="icons">
                        <img src="{base}/{dummy.icon}" alt="{dummy.title}">
                        <span>{dummy.title}</span>
                    </a>
                {/each}
            </div>
        </div>
        {#each pagetree.getChildren() as main}
            <div class="dropdown">
                <a class:top={true} class:active={isActive(main.webPath, currentPage)} href='{main.webPath}'>
                    <span>{main.pageData.title}</span>
                </a>
                {#if main.getChildren()}
                    <div class="tray real-entries">
                        {#each main.getChildren() as sub}
                            <a href="{sub.webPath}" class:active={isActive(`${sub.webPath}`, currentPage)}>
                                <span>{sub.pageData.title}</span>
                            </a>
                        {/each}
                    </div>
                {/if}
            </div>
        {/each}
    </div>
</nav>
<!--  -->