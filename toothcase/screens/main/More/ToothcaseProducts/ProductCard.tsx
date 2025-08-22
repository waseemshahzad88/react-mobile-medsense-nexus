import {Layout, padding} from '@app/appearance/layout';
import {MedsenseText} from '@app/components/Text';
import * as React from 'react';
import {Card} from '@app/components/Card';
import {ToothcaseProduct} from '@app/models/product';
import {Image, Linking, StyleSheet, View} from 'react-native';
import {MedsenseIcon} from '@app/components/Icon';
import {useTheme} from '@app/contexts/theme';

type ToothcaseProductCardProps = {
  product: ToothcaseProduct;
};

export const ToothcaseProductCard: React.FC<ToothcaseProductCardProps> = ({
  product,
}) => {
  const theme = useTheme();
  const onPress = React.useCallback(() => {
    Linking.openURL(product.linkUrl);
  }, [product]);

  return (
    <Card
      onPress={onPress}
      flavor="contrast"
      style={padding('bottom', 'p3')}
      key={product.id}>
      <View style={styles.row}>
        <View style={styles.imageWrapper}>
          <Image
            resizeMode="contain"
            style={styles.thumb}
            source={{uri: product.thumbUrl ?? undefined}}
          />
        </View>
        <View style={styles.infoWrapper}>
          <MedsenseText flavor="contrast" size="h4">
            {product.labels.name}
          </MedsenseText>
          <MedsenseText
            style={padding('top', 'p1')}
            flavor="contrast"
            size="sm">
            {product.labels.price}
          </MedsenseText>
        </View>
        <View style={styles.chevronWrapper}>
          <MedsenseIcon
            size={{width: 10}}
            color={theme.screens.contrast.textColor}
            icon="right-chevron"
          />
        </View>
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
  },
  imageWrapper: {
    marginRight: Layout.standardSpacing.p2,
  },
  thumb: {
    width: 30,
    height: 30,
  },
  infoWrapper: {
    flex: 1,
  },
  chevronWrapper: {
    alignSelf: 'center',
  },
});
