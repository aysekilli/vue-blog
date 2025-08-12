<template>
  <div v-if="post">
    <h2>{{ post.title }}</h2>
    <p>{{ post.content }}</p>
    <router-link to="/">← Geri Dön</router-link>
  </div>
</template>

<script>
export default {
  props: ['id'],
  data() {
    return {
      post: null
    }
  },
  mounted() {
    const allPosts = [
      { id: 1, title: 'Vue Nedir?', content: 'Vue, progressive bir JavaScripgt frameworküdür...' },
      { id: 2, title: 'Vue Router Kullanımı', content: 'Vue Router, sayfa geçişi sağlar...' }
    ]
    this.post = allPosts.find(p => p.id === Number(this.id))
  }
}
</script>
