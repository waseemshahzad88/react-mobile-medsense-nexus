import {ToothcaseProduct} from '@app/models/product';
import {useWrappedMedsenseAPIRequest} from '@app/services/api';
import {fetchToothcaseProducts} from '@app/services/api/products';
import {useEffect} from 'react';

type ToothcaseProductsAPI = {
  loading: boolean;
  error?: Error;
  response?: ToothcaseProduct[];
};

export const useToothcaseProductsAPI = (): ToothcaseProductsAPI => {
  const {loading, error, request, response} = useWrappedMedsenseAPIRequest(
    fetchToothcaseProducts,
  );
  useEffect(() => {
    request();
  }, [request]);

  return {
    loading,
    error,
    response,
  };
};
