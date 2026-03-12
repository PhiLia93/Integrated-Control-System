<template>
  <div class="common-layout">
    <el-container class="container">
      <!-- 页面顶部 -->
      <el-header class="header">
        
        <div class="title">集成控制系统</div>
      </el-header>

      <el-container>
        <!-- 一级选项区 -->
        <el-aside class="leftSide">
          
        </el-aside>
        <!-- 路由展示区 -->
        <div>Main</div>
      </el-container>

    </el-container>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
  .common-layout{
    height: 100vh;
    width: 100vw;
  }
  .container{
    height: 100%;
    width: 100%;
  }
  .header{
    height: 50px;
    display: flex;
    align-items: center;
    border-bottom: 1px solid rgb(50, 50, 50);
  }
  .leftSide{
    width: 70px;
    height: 100%;
    border-right: 1px solid rgb(50, 50, 50);
    display: flex;
    justify-content: center;
  }
</style>

