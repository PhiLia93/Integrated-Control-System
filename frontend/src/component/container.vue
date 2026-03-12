<template>
  <div class="common-layout">
    <el-container>
      <el-header class="header">

        <div class="title">集成控制系统</div>
      </el-header>
      <el-container>
        <el-aside width="200px">Aside</el-aside>
        <el-main>Main</el-main>
        <el-aside width="200px">Aside</el-aside>
      </el-container>
    </el-container>
  </div>
</template>

<script setup lang="ts">

</script>

<style scoped>
  .header{
    display: flex;
    align-items: center;
    background-color: #1a1a1a;
  }
  .Layer{
    display: flex;
  }
  .LeftSide{
    width: 100px;
  }
  .RightSide{
    width: 100px;
  }
</style>
