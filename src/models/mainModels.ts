export interface Collaborator {
  id: string;
  userId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  role?: string;
}

export interface NewCollaboratorForm {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

export interface KitForm {
  address: string;
  numberOfBoxes: number;
  shippingDate: string;
}

export interface ProtectionPlan {
  id: string;
  title: string;
  price: number;
  coverage?: string;
  iconClass: string;
  color: string;
}

export interface NewOrderData {
  collaborators: string[];
  boxType: number | null;
  kitDetails: KitForm;
  protectionPlan: string | null;
}
