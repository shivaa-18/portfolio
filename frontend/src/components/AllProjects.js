import React, { useEffect, useState } from "react";
import { Table, Button, Popconfirm, message, Space, Tag } from "antd";
import {
  deleteProject,
  getProjects,
  toggleProjectVisibility,
} from "../api/projectApi"; // Assume these APIs are defined
import { formatDate } from "../utils/formatDate";
import { MdDelete, MdEdit } from "react-icons/md";
import "../assets/css/AllProject.css";

const AllProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const data = await getProjects();
      setProjects(data);
    } catch (error) {
      message.error("Failed to fetch projects");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteProject(id);
      message.success("Project deleted successfully");
      fetchProjects(); // Refresh list
    } catch (error) {
      message.error("Failed to delete project");
    }
  };

  const handleToggleVisibility = async (id) => {
    try {
      await toggleProjectVisibility(id);
      message.success("Visibility updated");
      fetchProjects();
    } catch (error) {
      message.error("Failed to update visibility");
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  const columns = [
    {
      title: "Sr no.",
      key: "index",
      render: (text, record, index) => index + 1,
    },
    {
      title: "Project Name",
      dataIndex: "projectName",
      key: "projectName",
    },
    {
      title: "Tech Stack",
      dataIndex: "tech",
      key: "tech",
      render: (tech) => (
        <>
          {Array.isArray(tech) ? tech.map((t) => <Tag key={t}>{t}</Tag>) : tech}
        </>
      ),
    },
    {
      title: "Start Date",
      dataIndex: "startDate",
      key: "startDate",
      render: (date) => formatDate(date),
    },
    {
      title: "End Date",
      dataIndex: "endDate",
      key: "endDate",
      render: (date) => (date ? formatDate(date) : "Present"),
    },
    {
      title: "Actions",
      key: "actions",
      render: (_, record) => (
        <Space>
          <Button
            type="primary"
            onClick={() =>
              (window.location.href = `/edit-project/${record._id}`)
            }
          >
            <MdEdit size={22} />
          </Button>
          <Popconfirm
            title="Are you sure to delete this project?"
            onConfirm={() => handleDelete(record._id)}
            okText="Yes"
            cancelText="No"
          >
            <Button danger type="primary">
              <MdDelete size={22} />
            </Button>
          </Popconfirm>
          <Button
            type={record.isVisible ? "default" : "dashed"}
            onClick={() => handleToggleVisibility(record._id)}
          >
            {record.isVisible ? "Hide" : "Show"}
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div style={{ padding: 24 }}>
      <h2>All Projects</h2>
      <Table
        dataSource={projects}
        columns={columns}
        rowKey="_id"
        loading={loading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};

export default AllProjects;
