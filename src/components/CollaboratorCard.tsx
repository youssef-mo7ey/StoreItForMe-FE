import React from "react";

interface CollaboratorCardProps {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
}
const CollaboratorCard = ({
  collaborator,
}: {
  collaborator: CollaboratorCardProps;
}) => {
  return (
    <>
      <div className="p-2 px-4 rounded-lg mb-4 w-full shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
        <h3 className="text-sm font-semibold mb-1 capitalize ">
          {collaborator.firstName} {collaborator.lastName}
        </h3>
        <p className="text-xs text-gray-600">
          <span className="font-semibold"> Email: </span> {collaborator.email}
        </p>
        {collaborator.phone && (
          <p className="text-xs text-gray-600">
            <span className="font-semibold"> Phone: </span> {collaborator.phone}
          </p>
        )}
      </div>
    </>
  );
};

export default React.memo(CollaboratorCard);;
