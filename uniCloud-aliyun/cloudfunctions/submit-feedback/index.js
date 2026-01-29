'use strict';

const db = uniCloud.database();
const collection = db.collection('feedback');

exports.main = async (event, context) => {
  try {
    const { name, contact, content, type } = event;
    
    if (!content) {
      return {
        code: 400,
        message: '反馈内容不能为空'
      };
    }
    
    const result = await collection.add({
      name: name || '',
      contact: contact || '',
      content,
      type: type || '其他',
      created_at: new Date().toISOString(),
      status: 'pending'
    });
    
    return {
      code: 200,
      message: '反馈提交成功',
      data: {
        id: result.id
      }
    };
  } catch (error) {
    console.error('提交反馈失败:', error);
    return {
      code: 500,
      message: '提交反馈失败，请稍后重试'
    };
  }
};
