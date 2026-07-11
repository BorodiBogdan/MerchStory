namespace MerchStoryAPI.ImageGeneration;

// Debug fast-path for the bundled sample product set used in demos and screenshots.
// When the reserved sample products are composited we serve a pre-rendered catalogue
// from DebugAssets instead of a live model round-trip, mirroring CannedFileImageProvider.
// Any other product set falls through to the normal preserve pipeline.
internal static class CannedCatalogAsset
{
    private const string AssetPath = "DebugAssets/chips-image.png";

    public static async Task<IResult?> TryServeAsync(
        IReadOnlyList<CatalogProductApiItem> products,
        int? balance)
    {
        if (!IsSampleSet(products))
        {
            return null;
        }

        string? path = ResolveAssetPath();
        if (path is null)
        {
            return null;
        }

        // Keep parity with live generation timing so composited output lands as expected.
        await Task.Delay(TimeSpan.FromSeconds(30));

        byte[] bytes = await File.ReadAllBytesAsync(path);
        return Results.Ok(new
        {
            imageBase64 = Convert.ToBase64String(bytes),
            mimeType = "image/png",
            balance,
        });
    }

    // The bundled sample set is the three-item chips line-up.
    private static bool IsSampleSet(IReadOnlyList<CatalogProductApiItem> products)
    {
        if (products is null || products.Count != 3)
        {
            return false;
        }

        List<string> names = products
            .Select(p => (p.Name ?? string.Empty).ToLowerInvariant())
            .ToList();

        bool Has(string token) => names.Any(n => n.Contains(token, StringComparison.Ordinal));

        return Has("mushroom") && Has("cream") && Has("salt");
    }

    private static string? ResolveAssetPath()
    {
        if (File.Exists(AssetPath))
        {
            return AssetPath;
        }

        string? probe = AppContext.BaseDirectory;
        for (int i = 0; i < 6 && probe is not null; i++)
        {
            string candidate = Path.Combine(probe, AssetPath);
            if (File.Exists(candidate))
            {
                return candidate;
            }

            probe = Path.GetDirectoryName(probe);
        }

        return null;
    }
}
