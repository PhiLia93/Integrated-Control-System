<template>
    <div class="container">
        <div class="login_box">
            <h1 class="title">账号登录</h1>
            <el-input v-model="username" 
                      class="input_style" 
                      placeholder="用户名" />
            <!-- 加上 type="password" 就可以隐藏密码了, show-password 可以选择显示 -->
            <el-input v-model="password" 
                      class="input_style" 
                      placeholder="密码" 
                      type="password"
                      show-password />
            <!-- type:primary 就是说 这是个蓝色按钮，link 能把按钮变成可点击文字 -->
            <el-button type='primary' link class="forget" @click="forget">
                忘记密码
            </el-button>
            <el-button type='primary' class="login" @click="login">
                登录
            </el-button>
            <div class="error">{{error_hint}}</div>
        </div>
    </div>
</template>

<script setup lang="ts">

    import {ref} from 'vue'
    const username = ref('')
    const password = ref('')
    const error_hint = ref('')

    //忘记密码按钮
    const forget = () => {
        console.log('很抱歉，忘了现在也没办法...')
    }
    //登录按钮
    const login = () => {
        error_hint.value = '账号或密码错误'
    }

</script>

<style scoped>
    .container{
        width: 100vw;
        height: 100vh;
        /* 让登陆器居中 */
        display: flex;
        align-items: center;
        justify-content: center;
        /* 导入壁纸，cover能让壁纸覆盖整个页面，不然就是一块一块的 */
        background-image: url('@/item/login_paper.jpeg');
        background-size: cover;
    }
    .login_box{
        width: 300px;
        height: 350px;
        background-color: rgba(50, 50, 50, 0.9);
        border-radius: 10px;
        border: #7e7e7e solid 1px;
        /* 阴影: x轴偏移3px，y轴偏移3px，模糊10px; */
        box-shadow: 3px 3px 10px rgb(50, 50, 50);  
        /* 让登陆器内的元素垂直排列并水平居中并有一定间距 */
        display: flex;
        align-items: center;
        flex-direction: column;
        gap: 10px;
    }
    .title{
        color: #d2d2d2;
    }
    .input_style{
        width: 200px;
        height: 30px;
    }
    .forget{
        margin-left: 135px;
    }
    .login{
        margin-top: 20px;
        width: 100px;
        height: 30px;
    }
    .error{
        position: absolute;
        margin-top: 175px;
        margin-left: -115px;
        font-size: 12px;
        color: red;
    }

</style>

