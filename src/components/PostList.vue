<template>
  <ul>
    <li v-for="post in posts" :key="post.id">
      <router-link :to="'/post/' + post.id">{{ post.title }}</router-link>
    </li>
  </ul>
</template>

<script>
export default {
  props: ['posts']
}
</script>
