// 表单校验规则由 schema2code 生成，不建议直接修改校验规则，而建议通过 schema2code 生成, 详情: https://uniapp.dcloud.net.cn/uniCloud/schema


const validator = {
  "name": {
    "rules": [
      {
        "format": "string"
      },
      {
        "maxLength": 50
      }
    ],
    "title": "姓名",
    "label": "姓名"
  },
  "contact": {
    "rules": [
      {
        "format": "string"
      },
      {
        "maxLength": 100
      }
    ],
    "title": "联系方式",
    "label": "联系方式"
  },
  "content": {
    "rules": [
      {
        "required": true
      },
      {
        "format": "string"
      },
      {
        "minLength": 1,
        "maxLength": 2000
      }
    ],
    "title": "反馈内容",
    "label": "反馈内容"
  },
  "type": {
    "rules": [
      {
        "format": "string"
      },
      {
        "range": [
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
        ]
      }
    ],
    "title": "反馈类型",
    "label": "反馈类型"
  },
  "created_at": {
    "rules": [
      {
        "format": "string"
      }
    ],
    "title": "创建时间",
    "label": "创建时间"
  },
  "status": {
    "rules": [
      {
        "format": "string"
      },
      {
        "range": [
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
      }
    ],
    "title": "处理状态",
    "defaultValue": "pending",
    "label": "处理状态"
  }
}

const enumConverter = {
  "type_valuetotext": {
    "功能建议": "功能建议",
    "bug反馈": "bug反馈",
    "界面设计": "界面设计",
    "其他": "其他"
  },
  "status_valuetotext": {
    "pending": "pending",
    "processing": "processing",
    "completed": "completed"
  }
}

function filterToWhere(filter, command) {
  let where = {}
  for (let field in filter) {
    let { type, value } = filter[field]
    switch (type) {
      case "search":
        if (typeof value === 'string' && value.length) {
          where[field] = new RegExp(value)
        }
        break;
      case "select":
        if (value.length) {
          let selectValue = []
          for (let s of value) {
            selectValue.push(command.eq(s))
          }
          where[field] = command.or(selectValue)
        }
        break;
      case "range":
        if (value.length) {
          let gt = value[0]
          let lt = value[1]
          where[field] = command.and([command.gte(gt), command.lte(lt)])
        }
        break;
      case "date":
        if (value.length) {
          let [s, e] = value
          let startDate = new Date(s)
          let endDate = new Date(e)
          where[field] = command.and([command.gte(startDate), command.lte(endDate)])
        }
        break;
      case "timestamp":
        if (value.length) {
          let [startDate, endDate] = value
          where[field] = command.and([command.gte(startDate), command.lte(endDate)])
        }
        break;
    }
  }
  return where
}

export { validator, enumConverter, filterToWhere }
