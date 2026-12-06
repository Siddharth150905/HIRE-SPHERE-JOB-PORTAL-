import {
 useForm
} from "react-hook-form";

import {
 useNavigate
} from "react-router-dom";

import {
 useCreateCompany
} from "../../hooks/useCreateCompany";

export default function CreateCompany() {

 const navigate =
  useNavigate();

 const {
  register,
  handleSubmit,
  formState:{
   errors,
  },
 } = useForm();

 const {
  mutate,
  isPending,
 } =
 useCreateCompany();

 const onSubmit =
 (data) => {

  const formData =
   new FormData();

  formData.append(
   "name",
   data.name
  );

  formData.append(
   "description",
   data.description
  );

  formData.append(
   "website",
   data.website
  );

  if (
   data.logo?.[0]
  ) {

   formData.append(
    "logo",
    data.logo[0]
   );
  }

  mutate(
   formData,
   {
    onSuccess: () => {

     navigate(
      "/recruiter/company"
     );

    },
   }
  );
 };

 return (

  <div
   className="
    bg-white
    rounded-xl
    shadow
    p-8
   "
  >

   <h1
    className="
     text-3xl
     font-bold
     mb-6
    "
   >
    Create Company
   </h1>

   <form
    onSubmit={
     handleSubmit(
      onSubmit
     )
    }
    className="
     space-y-5
    "
   >

    <div>

     <input
      type="text"
      placeholder="Company Name"
      className="
       w-full
       border
       rounded-lg
       p-3
      "

      {...register(
       "name",
       {
        required:
         "Company name is required",
       }
      )}
     />

     {errors.name && (

      <p
       className="
        text-red-500
        text-sm
        mt-1
       "
      >
       {
        errors.name
         .message
       }
      </p>

     )}

    </div>

    <div>

     <textarea
      rows="5"
      placeholder="Company Description"
      className="
       w-full
       border
       rounded-lg
       p-3
      "

      {...register(
       "description",
       {
        required:
         "Description is required",
       }
      )}
     />

     {errors.description && (

      <p
       className="
        text-red-500
        text-sm
        mt-1
       "
      >
       {
        errors.description
         .message
       }
      </p>

     )}

    </div>

    <div>

     <input
      type="text"
      placeholder="Website URL"
      className="
       w-full
       border
       rounded-lg
       p-3
      "

      {...register(
       "website"
      )}
     />

    </div>

    <div>

     <label
      className="
       block
       mb-2
       font-medium
      "
     >
      Company Logo
     </label>

     <input
      type="file"

      {...register(
       "logo"
      )}
     />

    </div>

    <button
     type="submit"
     disabled={
      isPending
     }
     className="
      bg-blue-600
      text-white
      px-6
      py-3
      rounded-lg
      hover:bg-blue-700
     "
    >
     {
      isPending
       ? "Creating..."
       : "Create Company"
     }
    </button>

   </form>

  </div>
 );
}