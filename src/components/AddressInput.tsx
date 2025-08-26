import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';

interface AddressInputProps {
  onSubmit: (address: string) => void;
}

interface FormData {
  address: string;
}

const AddressInput: React.FC<AddressInputProps> = ({ onSubmit }) => {
  const [isLoading, setIsLoading] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<FormData>();

  const handleAddressSubmit = async (data: FormData) => {
    setIsLoading(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    onSubmit(data.address);
    setIsLoading(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="max-w-2xl mx-auto"
    >
      <div className="card p-8">
        <form onSubmit={handleSubmit(handleAddressSubmit)} className="space-y-6">
          <div>
            <label htmlFor="address" className="block text-lg font-semibold text-gray-900 mb-3">
              Enter Property Address
            </label>
            <input
              {...register('address', { 
                required: 'Property address is required',
                minLength: { value: 10, message: 'Please enter a complete address' }
              })}
              type="text"
              id="address"
              placeholder="123 Ocean Drive, Miami Beach, FL 33139"
              className={`input w-full text-lg ${errors.address ? 'border-danger-red' : ''}`}
              disabled={isLoading}
            />
            {errors.address && (
              <p className="mt-2 text-danger-red text-sm">{errors.address.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="btn-primary w-full text-lg py-4 relative overflow-hidden"
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-3">
                <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent" />
                <span>Analyzing Property...</span>
              </div>
            ) : (
              'Get Smart Valuation →'
            )}
          </button>
        </form>

        <div className="mt-6 text-center text-gray-600">
          <p className="text-sm">
            Powered by AI • Market Intelligence • Real-time Data
          </p>
        </div>
      </div>

      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-6 card p-6"
        >
          <div className="text-center">
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 text-primary-blue font-medium">
                <div className="w-2 h-2 bg-primary-blue rounded-full animate-pulse" />
                <span>Analyzing market factors...</span>
              </div>
            </div>
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 text-primary-teal font-medium">
                <div className="w-2 h-2 bg-primary-teal rounded-full animate-pulse delay-300" />
                <span>Finding comparable properties...</span>
              </div>
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-blue-600 font-medium">
                <div className="w-2 h-2 bg-blue-600 rounded-full animate-pulse delay-700" />
                <span>Calculating pricing trends...</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default AddressInput;