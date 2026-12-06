<script>
  import { base } from "#common/migration"; 
    import ProjectCollection from "../../components/project-directory/ProjectDirectory.svelte";
</script>

<svelte:head>
    <style lang="scss">
        @forward "./e2-project.scss";
    </style>
</svelte:head>

<ProjectCollection directory="expression2">
    <a href="https://github.com/Fasteroid/expression2-public">
        <img src="{base}/assets/expression2/github.png" alt="thumbnail">
        <div class="project-title">Public E2 Repository</div>
    </a>
</ProjectCollection>