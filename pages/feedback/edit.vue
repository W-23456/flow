<template>
  <view class="uni-container">
    <uni-forms ref="form" :model="formData" validateTrigger="bind">
      <uni-forms-item name="name" label="姓名">
        <uni-easyinput placeholder="用户姓名" v-model="formData.name"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="contact" label="联系方式">
        <uni-easyinput placeholder="用户联系方式（电话、邮箱等）" v-model="formData.contact"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="content" label="反馈内容" required>
        <uni-easyinput placeholder="用户反馈的具体内容" v-model="formData.content"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="type" label="反馈类型">
        <uni-data-checkbox v-model="formData.type" :localdata="formOptions.type_localdata"></uni-data-checkbox>
      </uni-forms-item>
      <uni-forms-item name="created_at" label="创建时间">
        <uni-easyinput placeholder="反馈提交的时间" v-model="formData.created_at"></uni-easyinput>
      </uni-forms-item>
      <uni-forms-item name="status" label="处理状态">
        <uni-data-checkbox v-model="formData.status" :localdata="formOptions.status_localdata"></uni-data-checkbox>
      </uni-forms-item>
      <view class="uni-button-group">
        <button type="primary" class="uni-button" style="width: 100px;" @click="submit">提交</button>
        <navigator open-type="navigateBack" style="margin-left: 15px;">
          <button class="uni-button" style="width: 100px;">返回</button>
        </navigator>
      </view>
    </uni-forms>
  </view>
</template>

<script>
  import { validator } from '../../js_sdk/validator/feedback.js';

  const db = uniCloud.database();
  const dbCmd = db.command;
  const dbCollectionName = 'feedback';

  function getValidator(fields) {
    let result = {}
    for (let key in validator) {
      if (fields.includes(key)) {
        result[key] = validator[key]
      }
    }
    return result
  }

  

  export default {
    data() {
      let formData = {
        "name": "",
        "contact": "",
        "content": "",
        "type": "",
        "created_at": "",
        "status": "pending"
      }
      return {
        formData,
        formOptions: {
          "type_localdata": [
            {
              "value": "功能建议",
              "text": "功能建议"
            },
            {
              "value": "bug反馈",
              "text": "bug反馈"
            },
            {
              "value": "界面设计",
              "text": "界面设计"
            },
            {
              "value": "其他",
              "text": "其他"
            }
          ],
          "status_localdata": [
            {
              "value": "pending",
              "text": "pending"
            },
            {
              "value": "processing",
              "text": "processing"
            },
            {
              "value": "completed",
              "text": "completed"
            }
          ]
        },
        rules: {
          ...getValidator(Object.keys(formData))
        }
      }
    },
    onLoad(e) {
      if (e.id) {
        const id = e.id
        this.formDataId = id
        this.getDetail(id)
      }
    },
    onReady() {
      this.$refs.form.setRules(this.rules)
    },
    methods: {
      
      /**
       * 验证表单并提交
       */
      submit() {
        uni.showLoading({
          mask: true
        })
        this.$refs.form.validate().then((res) => {
          return this.submitForm(res)
        }).catch(() => {
        }).finally(() => {
          uni.hideLoading()
        })
      },

      /**
       * 提交表单
       */
      submitForm(value) {
        // 使用 clientDB 提交数据
        return db.collection(dbCollectionName).doc(this.formDataId).update(value).then((res) => {
          uni.showToast({
            title: '修改成功'
          })
          this.getOpenerEventChannel().emit('refreshData')
          setTimeout(() => uni.navigateBack(), 500)
        }).catch((err) => {
          uni.showModal({
            content: err.message || '请求服务失败',
            showCancel: false
          })
        })
      },

      /**
       * 获取表单数据
       * @param {Object} id
       */
      getDetail(id) {
        uni.showLoading({
          mask: true
        })
        db.collection(dbCollectionName).doc(id).field("name,contact,content,type,created_at,status").get().then((res) => {
          const data = res.result.data[0]
          if (data) {
            this.formData = data
            
          }
        }).catch((err) => {
          uni.showModal({
            content: err.message || '请求服务失败',
            showCancel: false
          })
        }).finally(() => {
          uni.hideLoading()
        })
      }
    }
  }
</script>
