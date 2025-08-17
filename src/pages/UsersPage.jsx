import React, { useEffect, useMemo, useState } from "react";
import { Typography, Space, Input, Segmented, Button, Table, Pagination, List, Spin, Empty, Avatar, Popconfirm, message} from "antd";
import { SearchOutlined, AppstoreOutlined, BarsOutlined, PlusOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
import { useDispatch, useSelector } from "react-redux";
import { fetchUsers, createUser, updateUser, deleteUser } from "../features/users/usersSlice";
import UserModal from "../components/UserModal";
import UserCard from "../components/UserCard";

const { Title } = Typography;

export default function UsersPage() {
  const dispatch = useDispatch();
  const { items, status, error } = useSelector((s) => s.users);
  const [view, setView] = useState("Table");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const isLoading = status === "loading";

 useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);
  useEffect(() => { if (error) message.error(error); }, [error]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return items;
    return items.filter((u) => u.first_name?.toLowerCase().includes(q) || u.last_name?.toLowerCase().includes(q));
  }, [items, search]);

  const pageData = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  const columns = [
    { title: "", dataIndex: "avatar", key: "avatar", width: 72, render: (src) => <Avatar src={src} /> },
    { title: "Email", dataIndex: "email", key: "email", render: (email) => <a href={`mailto:${email}`}>{email}</a> },
    { title: "First Name", dataIndex: "first_name", key: "first_name" },
    { title: "Last Name", dataIndex: "last_name", key: "last_name" },
    { title: "Action", key: "action", render: (_, r) => (
      <Space>
        <Button size="small" icon={<EditOutlined />} onClick={() => { setEditing(r); setModalOpen(true); }}>Edit</Button>
        <Popconfirm title="Delete user?" onConfirm={() => handleDelete(r)} okText="Yes" cancelText="No">
          <Button size="small" danger icon={<DeleteOutlined />}>Delete</Button>
        </Popconfirm>
      </Space>
    ) },
  ];

  const handleCreate = () => { setEditing(null); setModalOpen(true); };
  const handleDelete = async (u) => {
    const res = await dispatch(deleteUser(u.id));
    if (deleteUser.fulfilled.match(res)) message.success("Deleted");
    else message.error(res.payload || "Delete failed");
  };
  const handleSubmit = async (values) => {
    const action = editing ? updateUser({ id: editing.id, data: values }) : createUser(values);
    const res = await dispatch(action);
    if ((editing && updateUser.fulfilled.match(res)) || (!editing && createUser.fulfilled.match(res))) {
      message.success(editing ? "Updated" : "Created");
      setModalOpen(false);
      setEditing(null);
    } else {
      message.error(res.payload || "Action failed");
    }
  };

  return (
    <Space direction="vertical" style={{ width: "100%" }} size="large">
      <Space align="center" style={{ width: "100%", justifyContent: "space-between" }}>
        <Title level={2} style={{ margin: 0 }}>Users</Title>
        <Space wrap>
          <Input placeholder="Search by first or last name" allowClear suffix={<SearchOutlined />} value={search} onChange={(e) => { setSearch(e.target.value); setPage(1); }} style={{ width: 320 }} />
          <Segmented options={[{ label: <span><BarsOutlined /> Table</span>, value: "Table" }, { label: <span><AppstoreOutlined /> Card</span>, value: "Card" }]} value={view} onChange={setView} />
          <Button type="primary" icon={<PlusOutlined />} onClick={handleCreate}>Create User</Button>
        </Space>
      </Space>

      {isLoading ? (
        <div style={{ display: "grid", placeItems: "center", padding: 48 }}><Spin /></div>
      ) : filtered.length === 0 ? (
        <Empty description="No users" />
      ) : view === "Table" ? (
        <>
          <Table rowKey={(r) => r.id} columns={columns} dataSource={pageData} pagination={false} />
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <Pagination current={page} pageSize={pageSize} total={filtered.length} showSizeChanger onChange={(p, ps) => { setPage(p); setPageSize(ps); }} style={{ marginTop: 16 }} />
          </div>
        </>
      ) : (
        <List grid={{ gutter: 16, xs: 1, sm: 2, md: 2, lg: 3, xl: 3, xxl: 4 }} dataSource={pageData} renderItem={(item) => (
          <List.Item>
            <UserCard user={item} onEdit={(u) => { setEditing(u); setModalOpen(true); }} onDelete={handleDelete} />
          </List.Item>
        )} />
      )}

      <UserModal open={modalOpen} onCancel={() => { setModalOpen(false); setEditing(null); }} initialValues={editing || {}} onSubmit={handleSubmit} />
    </Space>
  );
}