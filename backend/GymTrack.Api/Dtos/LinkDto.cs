using System.Text.Json.Serialization;

namespace GymTrack.Api.Dtos;

public record LinkDto(string Href);

public abstract record Resource
{
    [JsonPropertyName("_links")]
    [JsonPropertyOrder(1)]
    public IReadOnlyDictionary<string, LinkDto> Links { get; init; } = new Dictionary<string, LinkDto>();
}
