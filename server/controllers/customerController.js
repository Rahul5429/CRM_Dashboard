import Customer from "../models/Customer.js";

export const getCustomers = async (req, res) => {
  const customers = await Customer.find();
  res.json(customers);
};

export const addCustomer = async (req, res) => {
  const customer = new Customer(req.body);
  await customer.save();
  res.json(customer);
};
