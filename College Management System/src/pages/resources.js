export const departmentConfig = {
  title: 'Departments',
  singular: 'Department',
  endpoint: '/departments',
  fields: [
    { name: 'departmentName', label: 'Department Name', required: true },
    { name: 'departmentCode', label: 'Code', required: true },
    { name: 'hod', label: 'HOD', required: true },
    { name: 'totalStudents', label: 'Total Students', type: 'number', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone', type: 'tel', required: true },
  ],
  columns: [
    { key: 'departmentName', label: 'Name' },
    { key: 'departmentCode', label: 'Code' },
    { key: 'hod', label: 'HOD' },
    { key: 'totalStudents', label: 'Students' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
  ],
};

export const studentConfig = {
  title: 'Students',
  singular: 'Student',
  endpoint: '/students',
  fields: [
    { name: 'name', label: 'Name', required: true },
    { name: 'age', label: 'Age', type: 'number', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone', type: 'tel', required: true },
    {
      name: 'department', label: 'Department', type: 'select', required: true,
      optionsEndpoint: '/departments', optionValue: 'departmentName', optionLabel: 'departmentName',
    },
    { name: 'address', label: 'Address', required: true },
  ],
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'age', label: 'Age' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'department', label: 'Department' },
    { key: 'address', label: 'Address' },
  ],
};

export const staffConfig = {
  title: 'Staff',
  singular: 'Staff member',
  endpoint: '/staff',
  fields: [
    { name: 'name', label: 'Name', required: true },
    { name: 'age', label: 'Age', type: 'number', required: true },
    { name: 'email', label: 'Email', type: 'email', required: true },
    { name: 'phone', label: 'Phone', type: 'tel', required: true },
    { name: 'designation', label: 'Designation', required: true },
    {
      name: 'department', label: 'Department', type: 'select', required: true,
      optionsEndpoint: '/departments', optionValue: '_id', optionLabel: 'departmentName',
    },
    { name: 'salary', label: 'Salary', type: 'number', required: true },
  ],
  columns: [
    { key: 'name', label: 'Name' },
    { key: 'age', label: 'Age' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'designation', label: 'Designation' },
    { key: 'department', label: 'Department', render: (i) => i.department?.departmentName ?? '—' },
    { key: 'salary', label: 'Salary' },
  ],
};

export const parentConfig = {
  title: 'Parents',
  singular: 'Parent',
  endpoint: '/parents',
  fields: [
    { name: 'parentName', label: 'Parent Name', required: true },
    { name: 'studentRollNo', label: 'Student Roll No', required: true },
    { name: 'relationship', label: 'Relationship', type: 'select', required: true, options: ['Father', 'Mother', 'Guardian'] },
    { name: 'email', label: 'Email', type: 'email' },
    { name: 'phone', label: 'Phone', type: 'tel', required: true },
    { name: 'occupation', label: 'Occupation' },
    { name: 'address', label: 'Address' },
  ],
  columns: [
    { key: 'parentName', label: 'Name' },
    { key: 'studentRollNo', label: 'Student Roll No' },
    { key: 'relationship', label: 'Relationship' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'occupation', label: 'Occupation' },
  ],
};
