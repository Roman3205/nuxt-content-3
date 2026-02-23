<script setup lang="ts">
const { data: home } = await useAsyncData(() => queryCollection('test').path('/').first())
const { data: posts } = await useAsyncData('blog', () => queryCollection('test').all())
const {data: nav} = await useAsyncData('nav', () => queryCollectionNavigation('test'))
useSeoMeta({
  title: home.value?.title,
  description: home.value?.description
})
const { data: surround } = await useAsyncData('surround', () => {
  return queryCollectionItemSurroundings('test', '/about')
})
const { data: search } = await useAsyncData('foo-surround', () => {
  return queryCollectionSearchSections('test')
})
const searchTerm = ref('')
</script>

<template>
  <div>
    <ContentRenderer v-if="home" :value="home" />
  <div v-else>Home not found</div>
  <ul>
      <li v-for="post in posts" :key="post.id">
        <span class="text-red-500">{{ post.title }}</span>
      </li>
    </ul>
   <div>{{ nav }}</div>
   <div>{{ surround }}</div>
   <hr>
   <div>{{ home?.rawbody }}</div>
   <div>{{ home?.param }}</div>
   <!-- <div>{{ search }}</div> -->
   <UContentSearch
    v-model:search-term="searchTerm"
    :files="search"
    :navigation="nav"
    :fuse="{ resultLimit: 42 }"
  />
  </div>
</template>
