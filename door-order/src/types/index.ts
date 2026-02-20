export type DoorOrder = {
  id?: string;
  order_date: string;
  customer_name: string;
  service_address: string;
  phone: string;
  door_size: string;
  door_model: string;
  color: string;
  notes: string;
  created_at?: string;
  updated_at?: string;
};

export type DoorInspection = {
  id?: string;
  inspection_date: string;
  tech_name: string;
  customer_name: string;
  service_address: string;
  findings: string;
  recommended_repairs: string;
  created_at?: string;
  updated_at?: string;
};
