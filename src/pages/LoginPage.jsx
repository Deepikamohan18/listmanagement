import React, { useEffect } from "react";
import { Card, Typography, Form, Input, Checkbox, Button, message } from "antd";
import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { loginThunk } from "../features/auth/authSlice";

const { Title } = Typography;

export default function LoginPage() {
  const [form] = Form.useForm();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const auth = useSelector((s) => s.auth);

  useEffect(() => {
    if (auth.token) navigate("/users", { replace: true });
  }, [auth.token, navigate]);
  
  const onFinish = async (values) => {
    const res = await dispatch(loginThunk({ email: values.email, password: values.password }));
    if (loginThunk.fulfilled.match(res)) {
      message.success("Welcome!");
      navigate("/users", { replace: true });
    } else {
      message.error(res.payload || "Login failed");
    }
  };

  return (
    <div style={{ display: "grid", placeItems: "center", minHeight: "70vh" }}>
      <Card style={{ width: 420 }}>
        <Title level={3} style={{ textAlign: "center", marginBottom: 24 }}>Log in</Title>
        <Form form={form} initialValues={{ remember: true }} layout="vertical" onFinish={onFinish}>
          <Form.Item name="email" label="Email" rules={[{ required: true }, { type: "email" }]}>
            <Input prefix={<UserOutlined />} placeholder="eve.holt@reqres.in" />
          </Form.Item>
          <Form.Item name="password" label="Password" rules={[{ required: true, min: 6 }]}>
            <Input.Password prefix={<LockOutlined />} placeholder="••••••" />
          </Form.Item>
          <Form.Item name="remember" valuePropName="checked"><Checkbox>Remember me</Checkbox></Form.Item>
          <Button type="primary" htmlType="submit" block loading={auth.status === "loading"}>Log in</Button>
        </Form>
      </Card>
    </div>
  );
}
