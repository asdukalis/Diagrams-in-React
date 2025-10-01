import { Table } from "antd";
import { useCrypto } from "../context/crypto-context";

const columns = [
  {
    title: "Name",
    dataIndex: "name",
    sorter: (a, b) => a.name.length - b.name.length,
    sortDirection: ['descend']
    // filters: [
    //   {
    //     text: "Joe",
    //     value: "Joe",
    //   },
    //   {
    //     text: "Category 1",
    //     value: "Category 1",
    //     children: [
    //       {
    //         text: "Yellow",
    //         value: "Yellow",
    //       },
    //       {
    //         text: "Pink",
    //         value: "Pink",
    //       },
    //     ],
    //   },
    //   {
    //     text: "Category 2",
    //     value: "Category 2",
    //     children: [
    //       {
    //         text: "Green",
    //         value: "Green",
    //       },
    //       {
    //         text: "Black",
    //         value: "Black",
    //       },
    //     ],
    //   },
    // ],
    // filterMode: "tree",
    // filterSearch: true,
    // onFilter: (value, record) => record.name.includes(value),
    // width: "30%",
  },
  {
    title: "Price, $",
    dataIndex: "price",
    defaultSortOrder: 'descend',
    sorter: (a, b) => a.price - b.price,
  },
  {
    title: "Amount",
    dataIndex: "amount",
    defaultSortOrder: 'descend',
    sorter: (a, b) => a.amount - b.amount,
    // filters: [
    //   {
    //     text: "London",
    //     value: "London",
    //   },
    //   {
    //     text: "New York",
    //     value: "New York",
    //   },
    // ],
    // onFilter: (value, record) => record.address.startsWith(value),
    // filterSearch: true,
    // width: "40%",
  },
];

export default function AssetsTable() {
  const {assets} = useCrypto()
    
  const data = assets.map((a) => ({
    key: a.id,
    name: a.name,
    price: a.price,
    amount: a.amount,}
))
  // const onChange = (pagination, filters, sorter, extra) => {
  //   console.log("params", pagination, filters, sorter, extra);
  // };

  return (
    <Table
      columns={columns}
      dataSource={data}
      // onChange={onChange}
      pagination={false}
    />
  );
}
