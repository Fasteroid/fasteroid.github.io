<script lang="ts">

    import type { PrefixedIntStr } from '#common/uniqueid';
    import type { CarouselImageData } from '../carousel-common';
    export let id:   PrefixedIntStr;
    export let data: CarouselImageData
</script>

<style lang="scss">
    @forward "./carouselimage.scss";
</style>

<div id="{id}" class="carousel-image {data.first ? "" : "hidden"}">
    <img src="/{data.file}" alt="{data.capt2}" class="image">
</div>