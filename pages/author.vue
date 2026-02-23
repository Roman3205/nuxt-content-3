<template>
  <div>
      <ul>
    <li v-for="author in authors" :key="author.id">
      {{ author.name }}
      <img :src="author.avatar" :alt="author.name" height="100">
    </li>
  </ul>
  </div>
</template>

<script lang="ts" setup>
const {data: authors} = await useAsyncData('authors', () => queryCollection('authors').all())
</script>

<style>

</style>