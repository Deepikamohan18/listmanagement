import React, { useEffect } from "react";
import { Modal, Form, Input } from "antd";

export default function UserModal({ open, onCancel, initialValues, onSubmit }) {
  const [form] = Form.useForm();
  useEffect(() => {
    if (open) form.setFieldsValue(initialValues || {});
  }, [open, initialValues, form]);
  return (
    <Modal title={initialValues?.id ? "Edit User" : "Create New User"} open={open} onCancel={onCancel} onOk={() => form.submit()} okText="Submit" destroyOnHidden>
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        <Form.Item name="first_name" label="First Name" rules={[{ required: true }]}>
          <Input placeholder="Please enter first name" />
        </Form.Item>
        <Form.Item name="last_name" label="Last Name" rules={[{ required: true }]}>
          <Input placeholder="Please enter last name" />
        </Form.Item>
        <Form.Item name="email" label="Email" rules={[{ required: true }, { type: "email" }]}>
          <Input placeholder="Please enter email" />
        </Form.Item>
        <Form.Item name="avatar" label="Profile Image Link" rules={[{ required: true }]}>
          <Input placeholder="Please enter profile image link" />
        </Form.Item>
      </Form>
    </Modal>
  );
}