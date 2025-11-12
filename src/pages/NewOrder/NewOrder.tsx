import { Button } from "primereact/button";
import pic from "../../assets/logos/img1.svg";
import pic2 from "../../assets/logos/img2.svg";
import { useEffect, useState } from "react";
import usePageMetadata from "../../hooks/usePageMetadata";
import axiosInstance from "../../api/axiosInstance";
import { API_ENDPOINTS } from "../../api/apis";
import CollaboratorCard from "../../components/CollaboratorCard";
import type { Collaborator } from "../../models/mainModels";
import { Checkbox } from "primereact/checkbox";
import { Dialog } from "primereact/dialog";
import { InputText } from "primereact/inputtext";
import Stepper from "../../components/Stepper";
import {
  InputNumber,
  type InputNumberValueChangeEvent,
} from "primereact/inputnumber";
import { number } from "yup";

// Define the initial state for the new collaborator form
const initialNewCollaboratorState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
};

// Define the initial state for the Adding Kit form
const initialNewKitState = {
  address: "",
  numberOfBoxes: 1,
  shippingDate: "",
};

const NewOrder = () => {
  usePageMetadata("Create New Order - StoreIt4Me", "");
  const [collaborators, setCollaborators] = useState<Collaborator[]>([]);
  const [selectedCollaboratorIds, setSelectedCollaboratorIds] = useState<
    string[]
  >([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  // State to hold the data for the new collaborator form
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);
  const [protectionPlans, setprotectionPlans] = useState<any>([
    {
      id: "basic",
      title: "Basic",
      price: 15,
      coverage: "$1,000.00",
      iconClass: "pi pi-lock",
      color: "text-blue-500",
    },
    {
      id: "premium",
      title: "Premium",
      price: 25,
      coverage: "$2,500.00",
      iconClass: "pi pi-shield",
      color: "text-yellow-500",
    },
    {
      id: "waive",
      title: "Waive Coverage (for now)",
      price: 0,
      coverage: "",
      iconClass: "pi pi-times-circle",
      color: "text-gray-400",
    },
  ]);

  const [newCollaborator, setNewCollaborator] = useState(
    initialNewCollaboratorState
  );
  // State to hold the data for the new Kit form
  const [newKit, setNewKit] = useState(initialNewKitState);
  const [selectedBox, setSelectedBox] = useState<number | null>(null);
  const steps = [
    "Select Collaborators",
    "Order Details",
    "Select Protection Plan",
    "Review & Confirm",
  ];

  useEffect(() => {
    getCollaborators();
  }, []);

  // Handle input change for the new collaborator form
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setNewCollaborator((prev) => ({
      ...prev,
      [id]: value,
    }));
  };
  // Handle input change for the new Kit form
  const handleKitInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setNewKit((prev) => ({
      ...prev,
      [id]: value,
    }));
  };

  // Handle collaborator selection
  const handleCollaboratorSelect = (
    collaboratorId: string,
    isChecked: boolean
  ) => {
    setSelectedCollaboratorIds((prevIds) => {
      if (isChecked) {
        // Add ID if it's not already present
        if (!prevIds.includes(collaboratorId)) {
          return [...prevIds, collaboratorId];
        }
        return prevIds;
      } else {
        // Remove ID
        return prevIds.filter((id) => id !== collaboratorId);
      }
    });
  };

  // Handle adding a new collaborator via API POST request
  const handleAddCollaborator = async (e: React.FormEvent) => {
    e.preventDefault(); // Prevent default form submission behavior

    const payload = {
      ...newCollaborator,
    };

    try {
      // POST request to add the new collaborator
      const response = await axiosInstance.post(
        API_ENDPOINTS.COLLABORATORS.BASE,
        payload
      );

      // Update the local list with the new collaborator returned from the API
      // The API response.data should contain the new Collaborator object (with an ID)
      setCollaborators((prev) => [...prev, response.data]);

      // Clear the form fields
      setNewCollaborator(initialNewCollaboratorState);

      // Close the modal
      setIsModalVisible(false);
    } catch (error) {
      console.error("Error adding collaborator:", error);
      // NOTE: In a real app, you would display a Toast message here.
    }
  };

  // Fetch collaborators from API
  const getCollaborators = async () => {
    try {
      const response = await axiosInstance.get(
        API_ENDPOINTS.COLLABORATORS.BASE
      );
      setCollaborators(response.data);
    } catch (error) {
      console.error("Error fetching collaborators:", error);
    }
  };

  return (
    <>
      <Stepper steps={steps} currentStep={currentStep} />
      <div className="mb-5"></div>
      {currentStep === 0 && (
        <div className="step-1">
          <div className=" flex flex-col mt-5">
            <div className="flex">
              <div className="w-1/2 px-16 select-none">
                <img src={pic} alt="" />
                <div className="mt-10">
                  <p className="app-heading-1 mt-10">
                    Add your{" "}
                    <span className="text-brand-600 capitalize">
                      {" "}
                      parent or friend
                    </span>{" "}
                    to help you manage your order.
                  </p>
                  <p className="text-md text-gray-500">
                    Because they've been asking about your moving plan anyway.
                  </p>
                </div>
              </div>
              <div className="w-1/2 flex flex-col">
                <p className="hint-text capitalize">
                  Select Atleast one collaborator to start the order
                </p>
                <div className="">
                  {collaborators?.map((collaborator: Collaborator) => (
                    <div
                      className="flex items-center gap-4 w-full"
                      key={collaborator.id}
                    >
                      <Checkbox
                        color="#5673e0"
                        onChange={(e) =>
                          handleCollaboratorSelect(
                            collaborator.id,
                            e.checked || false
                          )
                        }
                        checked={selectedCollaboratorIds.includes(
                          collaborator.id
                        )}
                      ></Checkbox>
                      <CollaboratorCard
                        collaborator={collaborator}
                      ></CollaboratorCard>
                    </div>
                  ))}
                  <div>
                    <Button
                      className="app-button-secondary mt-4 text-center"
                      icon="pi pi-users"
                      label="Add New Collaborator"
                      onClick={() => setIsModalVisible(true)}
                    />
                  </div>
                </div>
                <div className="flex justify-end mt-5">
                  <Button
                    className="app-button-primary"
                    disabled={selectedCollaboratorIds.length === 0}
                    label="Next"
                    icon="pi pi-arrow-right"
                    onClick={() => setCurrentStep(1)}
                  />
                </div>
              </div>
            </div>
          </div>
          {/* PrimeReact Dialog Component */}
          <Dialog
            header="Add New Collaborator"
            visible={isModalVisible}
            style={{ width: "50vw" }}
            modal
            onHide={() => {
              setIsModalVisible(false);
              // Optional: clear form when closing modal without saving
              setNewCollaborator(initialNewCollaboratorState);
            }}
          >
            {/* Form Submission is now handled via onSubmit */}
            <form
              className="p-fluid space-y-4"
              onSubmit={handleAddCollaborator}
            >
              <div className=" flex gap-4 w-full">
                <div className="input-field w-1/2">
                  <label htmlFor="firstName">First Name</label>
                  <InputText
                    id="firstName"
                    placeholder="Enter First Name"
                    value={newCollaborator.firstName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="input-field w-1/2">
                  <label htmlFor="lastName">Last Name</label>
                  <InputText
                    id="lastName"
                    placeholder="Enter Last Name"
                    value={newCollaborator.lastName}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>
              <div className="input-field">
                <label htmlFor="email">Email</label>
                <InputText
                  id="email"
                  type="email"
                  placeholder="Enter Email"
                  value={newCollaborator.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="input-field">
                <label htmlFor="phone">Phone</label>
                {/* Note: If you need phone number formatting, use InputMask instead of InputText */}
                <InputText
                  id="phone"
                  type="tel"
                  placeholder="Enter Phone Number"
                  value={newCollaborator.phone}
                  onChange={handleInputChange}
                  required
                />
              </div>

              {/* Submit button inside the form */}
              <div className="flex justify-end pt-4">
                <div className="max-w-1/4 flex items-center gap-4">
                  <Button
                    severity="danger"
                    outlined
                    label="Cancel"
                    onClick={() => setIsModalVisible(false)}
                    type="button" // Use type="button" to prevent cancellation from submitting the form
                  />
                  <Button
                    className="app-button-primary"
                    label="Save"
                    type="submit" // This button now correctly submits the form
                  />
                </div>
              </div>
            </form>
          </Dialog>
        </div>
      )}
      {currentStep === 1 && (
        <div className="step-2">
          <div className="flex">
            <div className="w-1/2 px-16 select-none">
              <img src={pic2} alt="" />
              <div className="mt-10">
                <p className="app-heading-1 mt-10">
                  Select your Type Of{" "}
                  <span className="text-brand-600 capitalize">Storage</span>
                </p>
              </div>
            </div>
            <div className="w-1/2 flex flex-col">
              <div className="mt-10 flex gap-2">
                <div
                  onClick={() => {
                    setSelectedBox(1);
                    setNewKit(initialNewKitState);
                  }}
                  className={
                    selectedBox === 1
                      ? "border-2 rounded-lg border-brand-600 bg-gray-100 p-4 w-1/2 "
                      : "app-box-container w-1/2 pointer-cursor"
                  }
                >
                  <div className="flex items-baseline gap-2">
                    <h2 className="app-heading-3">I Need Kit </h2>
                    <i
                      style={{ fontSize: "1.25rem" }}
                      className="pi pi-box text-8xl"
                    ></i>
                  </div>
                  <p className="text-heading-5 text-gray-500 capitalize">
                    Choose this option if you need boxes by{" "}
                    <span className="text-brand-600">StoreIt4Me</span> to pack
                    your items.
                  </p>
                </div>
                <div
                  onClick={() => {
                    setSelectedBox(2);
                    setNewKit(initialNewKitState);
                  }}
                  className={
                    selectedBox === 2
                      ? "p-4 w-1/2 border-2 rounded-lg border-brand-600 bg-gray-100"
                      : "app-box-container w-1/2 pointer-cursor"
                  }
                >
                  <div className="flex items-baseline gap-2">
                    <h2 className="app-heading-3">I Have My Own</h2>
                    <i
                      style={{ fontSize: "1.25rem" }}
                      className="pi pi-th-large text-8xl"
                    ></i>
                  </div>
                  <p className="text-heading-5 text-gray-500 capitalize">
                    Choose this option if you already have boxes to pack your
                    items or your items include stuff dosen' fit in a box (e.g.
                    table, chair, fridge, etc).
                  </p>
                </div>
              </div>
              {selectedBox === 1 && (
                <div className="form mt-4">
                  <form className="space-y-4">
                    {/* Address Field */}
                    <div className="input-field">
                      <label htmlFor="address">Address</label>
                      <InputText
                        id="address"
                        placeholder="Enter Delivery Address"
                        value={newKit.address}
                        onChange={handleKitInputChange}
                        required
                      />
                    </div>

                    {/* Number of Boxes */}
                    <div className="input-field">
                      <label htmlFor="numberOfBoxes">Number of Boxes</label>
                      <InputNumber
                        inputId="numberOfBoxes"
                        value={newKit.numberOfBoxes}
                        onValueChange={(e: InputNumberValueChangeEvent) =>
                          setNewKit((prev) => ({
                            ...prev,
                            numberOfBoxes: e.value || 1,
                          }))
                        }
                        mode="decimal"
                        showButtons
                        min={1}
                        max={100}
                      />
                    </div>

                    {/* Shipping Date */}
                    <div className="input-field">
                      <label htmlFor="shippingDate">Shipping Date</label>
                      <p className="text-sm text-gray-500">
                        {" "}
                        Standard shipping takes
                        <strong className="text-black font-bold">
                          {" "}
                          3-5 business days
                        </strong>
                        .
                      </p>
                      <InputText
                        id="shippingDate"
                        type="date"
                        value={newKit.shippingDate}
                        onChange={handleKitInputChange}
                        required
                      />
                      <p className="text-sm text-gray-500">
                        We recommend choosing a date at least{" "}
                        <strong className="text-black font-bold">
                          1 week before your move
                        </strong>
                        .
                      </p>
                    </div>
                  </form>
                </div>
              )}
              <div className="flex justify-between mt-5">
                <Button
                  label="Back"
                  icon="pi pi-arrow-left"
                  onClick={() => setCurrentStep(0)}
                  className="app-button-primary"
                />
                <Button
                  label="Next"
                  icon="pi pi-arrow-right"
                  disabled={
                    selectedBox === null || selectedBox === 1
                      ? newKit.address === "" ||
                        newKit.shippingDate === "" ||
                        newKit.numberOfBoxes === 0
                        ? true
                        : false
                      : false
                  }
                  onClick={() => setCurrentStep(2)}
                  className="app-button-primary"
                />
              </div>
            </div>
          </div>
        </div>
      )}
      {currentStep === 2 && (
        <div className="step-3">
          <div className="flex">
            <div className="w-1/2 px-16 select-none">
              <img src={pic2} alt="" />
              <div className="mt-10">
                <p className="app-heading-1 mt-10">
                  Add{" "}
                  <span className="text-brand-600 capitalize">
                    Value Protection Plan
                  </span>
                </p>
                <p className="text-gray-500">
                  Choose your protection level to safeguard your belongings in
                  storage.
                </p>
              </div>
            </div>

            <div className="w-1/2 flex flex-col">
              {/* Protection Plan Options */}
              <div className="space-y-4 mt-8">
                {protectionPlans.map((plan: any) => (
                  <div
                    key={plan.id}
                    onClick={() => setSelectedPlan(plan.id)}
                    className={`flex justify-between items-center border rounded-xl p-4 cursor-pointer transition-all duration-200 ${
                      selectedPlan === plan.id
                        ? "border-brand-600 bg-gray-50 shadow-sm"
                        : "border-gray-300 hover:border-brand-400"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <i
                        className={`${plan.iconClass} ${plan.color} text-xl`}
                      />
                      <div>
                        <p className="font-semibold text-lg">{plan.title}</p>
                        {plan.coverage && (
                          <p className="text-sm text-gray-500">
                            Up to {plan.coverage} in coverage
                          </p>
                        )}
                        {plan.id === "waive" && (
                          <p className="text-sm text-gray-500">
                            Don’t need value protection plan
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {plan.price > 0 ? (
                        <p className="font-semibold text-brand-600">
                          ${plan.price}.00{" "}
                          <span className="text-gray-500 text-sm">/month</span>
                        </p>
                      ) : null}
                      <div className="w-4 h-4 border rounded-full flex items-center justify-center">
                        {selectedPlan === plan.id && (
                          <div className="w-2 h-2 bg-brand-600 rounded-full" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-6">
                <Button
                  label="Back"
                  icon="pi pi-arrow-left"
                  onClick={() => setCurrentStep(1)}
                  className="app-button-primary"
                />
                <Button
                  label="Next"
                  className="app-button-primary"
                  icon="pi pi-arrow-right"
                  disabled={!selectedPlan}
                  onClick={() => setCurrentStep(3)}
                />
              </div>
            </div>
          </div>
        </div>
      )}
      {currentStep === 3 && (
        <div className="step-4">
          <div className="flex">
            <div className="w-1/2 px-16 select-none">
              <img src={pic} alt="Review illustration" />
              <div className="mt-10">
                <p className="app-heading-1 mt-10">
                  Review your{" "}
                  <span className="text-brand-600 capitalize">
                    Order Details
                  </span>
                </p>
                <p className="text-gray-500">
                  Make sure everything looks correct before confirming your
                  order.
                </p>
              </div>
            </div>

            <div className="w-1/2 flex flex-col">
              <h2 className="app-heading-1"> Order Summary </h2>
              <div className="app-card space-y-4">
                <div className="collaborators-section">
                  <h3 className="app-heading-3 mb-0">Collaborators</h3>
                  <div className="pl-5">
                    {collaborators
                      .filter((collab) =>
                        selectedCollaboratorIds.includes(collab.id)
                      )
                      .map((collab: Collaborator) => (
                        <div key={collab.id} className="flexflex-col gap-2">
                          <p>{collab.firstName + " " + collab.lastName}</p>
                          <p>{collab.email}</p>
                          <p>{collab.phone}</p>
                        </div>
                      ))}
                  </div>
                </div>
                <div className="kit-section">
                  <h3 className="app-heading-3 mb-0">Kit Details</h3>
                  <div className="pl-5">
                    {!newKit.address? <p>No Kit Selected</p> : Object.entries(newKit).map(([key, value]) => (
                      <div key={key} className="flex flex-col gap-2">
                        <div className="flex gap-2  w-full">
                          <p className="capitalize font-bold">{key}:</p>
                          <p>{value}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className=" protection-plan-section">
                  <h3 className="app-heading-3 mb-0">Protection Plan</h3>
                  <div className="pl-5">
                    {selectedPlan}
                  </div>
                </div>
              </div>
              {/* Navigation Buttons */}
              <div className="flex justify-between mt-6">
                <Button
                  label="Back"
                  icon="pi pi-arrow-left"
                  onClick={() => setCurrentStep(2)}
                  className="app-button-primary"
                />
                <Button
                  label="Confirm Order"
                  className="app-button-primary"
                  onClick={() => {
                    // handle final submission here later
                    console.log({
                      collaborators: selectedCollaboratorIds,
                      boxType: selectedBox,
                      kitDetails: newKit,
                      protectionPlan: selectedPlan,
                    });
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default NewOrder;
