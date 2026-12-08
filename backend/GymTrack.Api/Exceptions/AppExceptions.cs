namespace GymTrack.Api.Exceptions;

public class NotFoundException(string message) : Exception(message);

public class ConflictException(string message) : Exception(message);

public class UnauthorizedException(string message) : Exception(message);

public class ForbiddenException(string message) : Exception(message);

public class UnprocessableException(string field, string message) : Exception(message)
{
    public string Field { get; } = field;
}
