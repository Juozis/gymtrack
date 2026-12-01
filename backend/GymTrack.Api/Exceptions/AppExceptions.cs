namespace GymTrack.Api.Exceptions;

public class NotFoundException(string message) : Exception(message);

public class ConflictException(string message) : Exception(message);

public class UnprocessableException(string message) : Exception(message);
