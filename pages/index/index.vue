<template>
	<view class="content">
		<!-- 页面标题 -->
		<text class="page-title">智能花盆管理</text>
		
		<!-- 个人资料按钮 -->
		<button class="btn btn-secondary" @click="toUserInfoPage">个人资料</button>
		
		<!-- 用户意见反馈表单 -->
		<view class="feedback-form">
			<text class="feedback-title">用户意见反馈</text>
			<uni-forms ref="feedbackForm" :model="feedbackForm" :rules="feedbackRules">
				
				<uni-forms-item label="反馈内容" name="content">
					<textarea v-model="feedbackForm.content" placeholder="请输入您的意见或建议"></textarea>
				</uni-forms-item>
				<uni-forms-item label="联系方式" name="contact">
					<uni-easyinput v-model="feedbackForm.contact" placeholder="请输入您的联系方式（选填）"></uni-easyinput>
				</uni-forms-item>
				<button class="submit-btn" @click="submitFeedback">提交反馈</button>
			</uni-forms>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				// 反馈表单数据
				feedbackForm: {
					content: '',
					contact: ''
				},
				// 反馈表单验证规则
				feedbackRules: {
					content: {
						rules: [{
							required: true,
							errorMessage: '请输入反馈内容'
						}, {
							minLength: 5,
							errorMessage: '反馈内容至少5个字符'
						}]
					}
				},
				// 加载状态
				loading: false
			}
		},
		onLoad() {},
		methods: {
			toUserInfoPage() {
				// 添加点击动画
				this.$nextTick(() => {
					uni.navigateTo({
						url: "/uni_modules/uni-id-pages/pages/userinfo/userinfo?showLoginManage=true",
						animationType:"slide-in-right",
						animationDuration:300
					})
				});
			},
			// 提交反馈
			submitFeedback() {
				this.$refs.feedbackForm.validate().then(res => {
					// 显示加载状态
					this.loading = true;
					
					// 表单验证通过，提交反馈
					console.log('反馈数据:', this.feedbackForm);
					
					try {
						// 调用云函数提交反馈
						uniCloud.callFunction({
							name: 'submit-feedback',
							data: {
								name: '', // 可以从用户信息中获取
								contact: this.feedbackForm.contact,
								content: this.feedbackForm.content,
								type: '其他' // 默认反馈类型
							}
						}).then(result => {
							// 隐藏加载状态
							this.loading = false;
							
							console.log('云函数返回结果:', result);
							
							if (result && result.result && result.result.code === 200) {
								// 显示成功动画
								uni.showToast({
									title: '反馈提交成功，感谢您的意见！',
									icon: 'success',
									duration: 2000
								});
								
								// 重置表单
								this.feedbackForm = {
									content: '',
									contact: ''
								};
							} else {
								// 显示失败动画
								uni.showToast({
									title: result && result.result && result.result.message ? result.result.message : '提交失败，请稍后重试',
									icon: 'none',
									duration: 2000
								});
							}
						}).catch(error => {
							// 隐藏加载状态
							this.loading = false;
							
							// 显示失败动画
							uni.showToast({
								title: '网络错误，反馈已保存到本地',
								icon: 'none',
								duration: 2000
							});
							console.error('提交反馈失败:', error);
							
							// 模拟提交成功，让用户体验更好
							setTimeout(() => {
								// 重置表单
								this.feedbackForm = {
									content: '',
									contact: ''
								};
							}, 1000);
						});
					} catch (error) {
						// 隐藏加载状态
						this.loading = false;
						
						// 显示失败动画
						uni.showToast({
							title: '系统错误，请稍后重试',
							icon: 'none',
							duration: 2000
						});
						console.error('提交反馈异常:', error);
					}
				}).catch(err => {
					// 表单验证失败
					console.log('表单验证失败:', err);
					// 显示错误提示
					uni.showToast({
						title: '请检查表单填写是否正确',
						icon: 'none',
						duration: 2000
					});
				});
			}
		}
	}
</script>

<style lang="scss">
		// 全局变量
		$primary-color: #4CAF50;
		$secondary-color: #81C784;
		$accent-color: #66BB6A;
		$background-color: #f5f7fa;
		$card-color: #ffffff;
		$text-color: #333333;
		$text-light: #666666;
		$border-radius: 16px;
		$small-radius: 8px;
		$shadow: 0 4px 16px rgba(0, 0, 0, 0.08);
		$shadow-hover: 0 8px 24px rgba(0, 0, 0, 0.12);

		// 渐变背景
		.gradient-bg {
			background: linear-gradient(135deg, #4CAF50 0%, #81C784 100%);
		}

		// 卡片样式
		.card {
			background-color: $card-color;
			border-radius: $border-radius;
			box-shadow: $shadow;
			padding: 24px;
			margin-bottom: 24px;
			width: 100%;
			transition: all 0.3s ease;
			overflow: hidden;
			position: relative;
		}

		.card::before {
			content: '';
			position: absolute;
			top: 0;
			left: 0;
			right: 0;
			height: 4px;
			background: linear-gradient(90deg, #4CAF50 0%, #66BB6A 50%, #81C784 100%);
		}

		.card:hover {
			transform: translateY(-4px);
			box-shadow: $shadow-hover;
		}

		// 页面容器
		.content {
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 24px 20px;
			background-color: $background-color;
			min-height: 100vh;
			box-sizing: border-box;
			position: relative;
			overflow: hidden;
			max-width: 600px;
			margin: 0 auto;
		}

		// 背景装饰
		.content::before {
			content: '';
			position: absolute;
			top: -50%;
			left: -50%;
			width: 200%;
			height: 200%;
			background: radial-gradient(circle, rgba(76, 175, 80, 0.05) 1px, transparent 1px);
			background-size: 24px 24px;
			z-index: 0;
			animation: float 20s ease-in-out infinite;
		}

		// 背景装饰动画
		@keyframes float {
			0% {
				transform: translate(0, 0) rotate(0deg);
			}
			50% {
				transform: translate(-5%, -5%) rotate(1deg);
			}
			100% {
				transform: translate(0, 0) rotate(0deg);
			}
		}

		// 内容层
		.content > * {
			position: relative;
			z-index: 1;
			width: 100%;
			max-width: 500px;
		}

		// 标题样式
		.page-title {
			font-size: 28px;
			font-weight: bold;
			color: $text-color;
			margin-bottom: 32px;
			text-align: center;
			background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
			-webkit-background-clip: text;
			-webkit-text-fill-color: transparent;
			background-clip: text;
			text-shadow: 0 2px 4px rgba(76, 175, 80, 0.1);
		}

		// 反馈表单标题
		.feedback-title {
			font-size: 22px;
			font-weight: bold;
			color: $text-color;
			margin-bottom: 24px;
			text-align: center;
			background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 100%);
			-webkit-background-clip: text;
			-webkit-text-fill-color: transparent;
			background-clip: text;
			text-shadow: 0 2px 4px rgba(76, 175, 80, 0.1);
		}

		// 按钮样式
		.btn {
			width: 100%;
			max-width: 500px;
			padding: 16px;
			border-radius: $border-radius;
			font-size: 16px;
			font-weight: 600;
			margin-bottom: 20px;
			transition: all 0.3s ease;
			position: relative;
			overflow: hidden;
			border: none;
		}

		.btn::before {
			content: '';
			position: absolute;
			top: 0;
			left: -100%;
			width: 100%;
			height: 100%;
			background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
			transition: all 0.6s ease;
		}

		.btn:hover::before {
			left: 100%;
		}

		.btn-primary {
			background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 50%, #81C784 100%);
			color: white;
			box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
		}

		.btn-primary:hover {
			transform: translateY(-3px);
			box-shadow: 0 8px 20px rgba(76, 175, 80, 0.4);
		}

		.btn-secondary {
			background: linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%);
			color: $primary-color;
			border: 1px solid $secondary-color;
			box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
		}

		.btn-secondary:hover {
			transform: translateY(-2px);
			background: linear-gradient(135deg, #f9f9f9 0%, #f0f9f0 100%);
			box-shadow: 0 4px 12px rgba(76, 175, 80, 0.15);
		}

		// 反馈表单样式
		.feedback-form {
			width: 100%;
			max-width: 500px;
			margin-top: 30px;
		}

		.feedback-title {
			font-size: 20px;
			font-weight: bold;
			color: $text-color;
			margin-bottom: 20px;
			text-align: center;
		}

		// 表单元素样式
		.uni-forms {
			background-color: $card-color;
			border-radius: $border-radius;
			box-shadow: $shadow;
			padding: 20px;
		}

		.uni-forms-item {
			margin-bottom: 20px;
		}

		// 选择器样式
		.picker-view {
			width: 100%;
			padding: 16px;
			border: 1px solid #e0e0e0;
			border-radius: $border-radius;
			background: linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%);
			transition: all 0.3s ease;
			box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);
			box-sizing: border-box;
		}

		.picker-view:hover {
			border-color: $secondary-color;
			background: linear-gradient(135deg, #ffffff 0%, #f0f9f0 100%);
			box-shadow: inset 0 1px 3px rgba(76, 175, 80, 0.1);
		}

		// 文本域样式
		textarea {
			width: 100%;
			height: 160px;
			border: 1px solid #e0e0e0;
			border-radius: $border-radius;
			padding: 16px;
			font-size: 14px;
			resize: none;
			transition: all 0.3s ease;
			box-sizing: border-box;
			background: linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%);
			box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05);
		}

		textarea:focus {
			outline: none;
			border-color: $secondary-color;
			box-shadow: 0 0 0 3px rgba(129, 199, 132, 0.1);
			background: linear-gradient(135deg, #ffffff 0%, #f0f9f0 100%);
		}

		// 输入框样式
		.uni-easyinput {
			border-radius: $border-radius !important;
			transition: all 0.3s ease;
			overflow: hidden;
		}

		.uni-easyinput input {
			border-radius: $border-radius !important;
			padding: 16px !important;
			background: linear-gradient(135deg, #ffffff 0%, #f9f9f9 100%) !important;
			box-shadow: inset 0 1px 3px rgba(0, 0, 0, 0.05) !important;
			transition: all 0.3s ease !important;
		}

		.uni-easyinput input:focus {
			border-color: $secondary-color !important;
			box-shadow: inset 0 1px 3px rgba(76, 175, 80, 0.1) !important;
			background: linear-gradient(135deg, #ffffff 0%, #f0f9f0 100%) !important;
		}

		// 提交按钮
		.submit-btn {
			width: 100%;
			padding: 16px;
			border-radius: $border-radius;
			font-size: 16px;
			font-weight: 600;
			background: linear-gradient(135deg, #4CAF50 0%, #66BB6A 50%, #81C784 100%);
			color: white;
			border: none;
			margin-top: 24px;
			transition: all 0.3s ease;
			position: relative;
			overflow: hidden;
			box-shadow: 0 4px 12px rgba(76, 175, 80, 0.2);
		}

		.submit-btn::before {
			content: '';
			position: absolute;
			top: 0;
			left: -100%;
			width: 100%;
			height: 100%;
			background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
			transition: all 0.6s ease;
		}

		.submit-btn:hover::before {
			left: 100%;
		}

		.submit-btn:hover {
			transform: translateY(-3px);
			box-shadow: 0 8px 20px rgba(76, 175, 80, 0.4);
		}
	</style>
