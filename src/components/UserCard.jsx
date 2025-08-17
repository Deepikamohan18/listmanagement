import React from "react";
import { Card, Avatar, Space, Button, Popconfirm } from "antd";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";

export default function UserCard({ user, onEdit, onDelete }) {
  return (
    <Card hoverable style={{ borderRadius: 16 }}>
      <Space direction="vertical" align="center" style={{ width: "100%" }}>
        <Avatar size={88} src={user.avatar} />
        <div style={{ fontSize: 20, fontWeight: 600 }}>{user.first_name} {user.last_name}</div>
        <div style={{ opacity: 0.8 }}>{user.email}</div>
        <Space style={{ marginTop: 8 }}>
          <Button icon={<EditOutlined />} onClick={() => onEdit(user)}>Edit</Button>
          <Popconfirm title="Delete user?" onConfirm={() => onDelete(user)} okText="Yes" cancelText="No">
            <Button danger icon={<DeleteOutlined />}>Delete</Button>
          </Popconfirm>
        </Space>
      </Space>
    </Card>
  );
}