<template>
  <div>
    <h2>Blog Yazıları</h2>

    <!-- Slot örneği -->
    <Card>
      <p>Hoş geldiniz! Aşağıda blog yazılarımızı bulabilirsiniz.</p>
    </Card>

    <PostList :posts="posts" />
  </div>
</template>

<script>
import PostList from '../components/PostList.vue'
import Card from '../components/Card.vue'

export default {
  components: { PostList, Card },
  data() {
    return {
      posts: [
        { id: 1, title: 'Vue Nedir?', content: 'Vue, progressive bir JS frameworküdür...' },
        { id: 2, title: 'Vue Router Kullanımı', content: 'Vue Router, sayfa geçişlerini sağlar...' }
      ]
    }
  }
}
</script>
