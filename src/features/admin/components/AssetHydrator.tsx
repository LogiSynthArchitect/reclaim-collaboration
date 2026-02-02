import React, { useState, useEffect } from 'react';
import { Image, View, Spinner, Text } from 'tamagui';
import { AssetRepo } from '../../../infra/persistence/repository';

export const AssetHydrator = ({ assetId, label }: { assetId: string, label: string }) => {
  const [data, setData] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAsset = async () => {
      if (!assetId) return;
      try {
        const asset = await AssetRepo.get(assetId);
        if (asset && asset.data) setData(asset.data);
      } finally {
        setLoading(false);
      }
    };
    fetchAsset();
  }, [assetId]);

  return (
    <View width="100%" height={200} backgroundColor="rgba(255,255,255,0.02)" borderRadius={8} overflow="hidden" justifyContent="center" alignItems="center" borderWidth={1} borderColor="rgba(255,255,255,0.05)">
      <Text position="absolute" top={8} left={8} fontSize="$1" color="white" opacity={0.3} fontWeight="bold">{label}</Text>
      {loading ? (
        <Spinner color="#00F0FF" />
      ) : data ? (
        <Image source={{ uri: data }} width="100%" height="100%" resizeMode="contain" />
      ) : (
        <Text color="white" opacity={0.2} fontSize="$1">NO_ASSET_FOUND</Text>
      )}
    </View>
  );
};
