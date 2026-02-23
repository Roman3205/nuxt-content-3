<template>
  <div>
   <h2>{{ data.title }}</h2>
   <h4>{{data.description}}</h4>
   {{ data }}
  </div>
</template>

<script lang="ts" setup>
const {data} = await useAsyncData('posts', () => queryCollection('posts').first())
</script>

<style>

</style>