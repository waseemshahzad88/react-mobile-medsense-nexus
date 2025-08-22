import {MedsenseScreen} from '@app/components/Screen';
import * as React from 'react';
import {MoreStackScreenProps} from '../types';
import {ScrollView} from 'react-native';
import {useToothcaseProductsAPI} from './hooks';
import {ScreenLogoHeader} from '@app/components/ScreenLogoHeader';
import {ScreenTextHeading} from '@app/components/ScreenTextHeading';
import {ToothcaseProductCard} from './ProductCard';

type ToothcaseProductsProps = MoreStackScreenProps<'ToothcaseProducts'>;
// type ToothcaseProductsProps = MoreStackScreenProps;

const copy = {
  title: 'Use Your Rewards Here',
  signOut: 'Sign Out',
};

export const ToothcaseProducts: React.FC<ToothcaseProductsProps> = ({
  navigation,
}) => {
  const {loading, response} = useToothcaseProductsAPI();

  return (
    <MedsenseScreen showLoadingOverlay={loading} includeSpacing={true}>
      <ScreenLogoHeader />
      <ScreenTextHeading
        onPressBack={() => navigation.goBack()}
        title={copy.title}
        subtitle={null}
      />
      <ScrollView>
        {response?.map(product => (
          <ToothcaseProductCard key={product.id} product={product} />
        ))}
      </ScrollView>
    </MedsenseScreen>
  );
};
