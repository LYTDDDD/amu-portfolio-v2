## MODIFIED Requirements

### Requirement: 空档案保持诚实
档案区域在没有已撰写条目时 SHALL 显示诚实空状态，并且 SHALL NOT 将虚构作品或占位声明作为真实内容呈现。

#### Scenario: 档案没有已撰写条目
- **WHEN** 访客打开没有已撰写条目的档案区域
- **THEN** 页面呈现诚实空状态，并说明真实内容仍在准备或核对中，而不是虚构的作品集内容
